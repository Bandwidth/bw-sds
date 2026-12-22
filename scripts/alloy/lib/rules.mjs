// How each row and each prop line of src/alloy/alloy-map.json is switched.
// The mapping document and the codemod both read the map through this file, so
// what the document says is what the codemod does.
//
// Nothing here names a component. Every decision comes from fields of the map:
// switch, match, confidence, alloy.public, text, and on prop lines status,
// auto, confidence, values, alloy_parts and note.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

export const repoRoot = join(
  dirname(fileURLToPath(import.meta.url)),
  "..",
  "..",
  "..",
);
export const mapPath = join(repoRoot, "src/alloy/alloy-map.json");
export const loadMap = (path = mapPath) =>
  JSON.parse(readFileSync(path, "utf8"));

// The map's `switch` values are sentences. They are told apart by how they
// start, and an unknown one stops the run instead of being guessed at.
const SWITCH_KINDS = [
  ["codemod", "codemod from this map"],
  ["transform", "hand-written transform"],
  ["takes-alloy-shape", "bw-sds takes Alloy's shape"],
  ["no-counterpart", "no Alloy counterpart"],
  ["marketing", "not needed: a marketing block"],
];
export const switchKind = (row) => {
  const found = SWITCH_KINDS.find(([, start]) => row.switch.startsWith(start));
  if (!found)
    throw new Error(`Unknown switch value in the map: "${row.switch}"`);
  return found[0];
};

export const REASONS = {
  "no counterpart": "Alloy has no counterpart",
  marketing: "a marketing block, not part of the app",
  "not exported": "the Alloy counterpart is not exported from the package",
  "no transform": "the structure differs and no transform is written for it",
  "takes Alloy's shape first":
    "bw-sds is to take Alloy's shape here first; until its props line up, by hand",
  "text by hand":
    "this text style serves several slots that Alloy draws differently",
  "no text variant": "Alloy has no Typography variant for this style",
  guess: "the map marks this as a guess",
  "different shape": "the prop has a different shape in Alloy",
  "bwsds only": "Alloy has no such prop",
  "needs a person": "a rename with a condition attached (see the note)",
  "several props to one": "several bw-sds props feed one Alloy prop",
  "children to prop": "the children become a prop in Alloy",
  "prop to children": "the prop becomes children in Alloy",
  "value not mapped": "the map has no Alloy value for this value",
  "value not literal":
    "the value is not a literal, so it cannot be mapped here",
  "not in the map": "the map has no line for this prop",
  attribute: "check that Alloy's component passes it on",
  "spread props": "props are spread in; they are not converted",
  "used as a value":
    "the component is passed as a value, not written as an element",
  "required in Alloy": "Alloy requires a prop bw-sds does not have",
  "not mechanical": "the transform does not cover this way of writing it",
};

/**
 * What happens to a bw-sds export.
 *   switch     renamed to the Alloy export, props follow the prop lines
 *   transform  rewritten by a hand-written transform (when one is registered)
 *   hand       left as it is, listed for a person, with `reason`
 *   stay       left as it is and not listed per use (no counterpart, marketing)
 */
export const rowPlan = (
  row,
  { applyGuesses = false, transforms = {} } = {},
) => {
  const kind = switchKind(row);
  const name = row.bwsds.export;
  if (kind === "marketing") return { kind: "stay", reason: "marketing" };
  if (kind === "no-counterpart")
    return { kind: "stay", reason: "no counterpart" };
  // A registered transform that rewrites the element takes the row, whatever
  // its switch value: the transform answers for the structure.
  if (transforms[name]?.element) {
    return { kind: "transform", transform: transforms[name] };
  }
  if (kind === "transform") return { kind: "hand", reason: "no transform" };
  if (!row.alloy) return { kind: "stay", reason: "no counterpart" };
  if (!row.alloy.public) return { kind: "hand", reason: "not exported" };
  if (kind === "takes-alloy-shape" || row.match === "composed") {
    return { kind: "hand", reason: "takes Alloy's shape first" };
  }
  // Text styles follow the text table (the lead's decision: by role), not the
  // confidence of the row.
  if (row.text) {
    if (row.text.by_hand) return { kind: "hand", reason: "text by hand" };
    if (!row.text.alloy_variant)
      return { kind: "hand", reason: "no text variant" };
    return {
      kind: "switch",
      // The text table names either a Typography variant or the component itself.
      variant:
        row.text.alloy_variant === row.alloy.export
          ? null
          : row.text.alloy_variant,
    };
  }
  if (row.confidence === "guess" && !applyGuesses) {
    return { kind: "hand", reason: "guess" };
  }
  return { kind: "switch", variant: null, onGuess: row.confidence === "guess" };
};

// The one Alloy prop a line points at on the counterpart itself, or null when
// it points at several props or at another component.
const singleTarget = (row, line) => {
  const parts = line.alloy_parts ?? [];
  if (parts.length !== 1 || parts[0].component !== row.alloy?.export)
    return null;
  return parts[0].prop;
};

// Alloy props that more than one hand-written line feeds: the data changes
// shape there (label and value into `items`), so none of those lines is a rename.
const sharedTargets = (row) => {
  const count = new Map();
  for (const line of row.props) {
    if (line.auto || !line.alloy) continue;
    for (const part of line.alloy_parts ?? []) {
      const key = `${part.component}.${part.prop}`;
      count.set(key, (count.get(key) ?? 0) + 1);
    }
  }
  return new Set([...count].filter(([, n]) => n > 1).map(([key]) => key));
};

/**
 * What happens to one prop of a switched element.
 *   keep    same name and values: nothing to do
 *   rename  attribute renamed to `to`; with `values`, literal values are mapped
 *   hand    left as it is, listed for a person, with `reason`
 */
export const linePlan = (row, line, { applyGuesses = false } = {}) => {
  if (line.status === "bwsds only")
    return { kind: "hand", reason: "bwsds only" };
  if (line.status === "different shape") {
    return { kind: "hand", reason: "different shape" };
  }
  const to = singleTarget(row, line);
  if (to === null) return { kind: "hand", reason: "different shape" };
  if (line.status === "same") return { kind: "keep" };
  // renamed, or values differ
  if (!line.auto && sharedTargets(row).has(`${row.alloy.export}.${to}`)) {
    return { kind: "hand", reason: "several props to one", to };
  }
  if (line.bwsds === "children")
    return { kind: "hand", reason: "children to prop", to };
  if (to === "children") return { kind: "hand", reason: "prop to children" };
  if (line.auto) return { kind: "rename", to, values: null };
  // A hand-written rename that carries a note changes more than the name
  // (another type, another counting base, a second prop to set). A value map
  // is explicit, so its note is only shown.
  if (!line.values && line.note)
    return { kind: "hand", reason: "needs a person" };
  if (line.confidence === "guess" && !applyGuesses) {
    return { kind: "hand", reason: "guess" };
  }
  return {
    kind: "rename",
    to,
    values: line.values ?? null,
    onGuess: line.confidence === "guess",
  };
};

// A mapped value in brackets is an instruction ("(default)", "(use a plain
// th)"), not a value.
export const isInstruction = (value) => /^\(.*\)$/.test(value);

/** Short text for the "how it switches" column. */
export const describeRowPlan = (plan) => {
  if (plan.kind === "switch") {
    return plan.variant
      ? `codemod, with \`variant="${plan.variant}"\``
      : plan.onGuess
        ? "codemod (on a guess)"
        : "codemod";
  }
  if (plan.kind === "transform")
    return `codemod, transform \`${plan.transform.name}\``;
  if (plan.kind === "stay") return `stays: ${REASONS[plan.reason]}`;
  return `by hand: ${REASONS[plan.reason]}`;
};
