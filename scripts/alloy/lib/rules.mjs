// How each row and each prop line of src/alloy/alloy-map.json is switched.
// The mapping document and the codemod both read the map through this file, so
// what the document says is what the codemod does.
//
// The gate is the map's own `codemod` field, on the row and on each prop line
// (`meta.for_a_codemod` in the map describes the values). Nothing here names a
// component, and nothing is worked out from status, confidence or notes when
// the map has spoken.
//
// Where the map leaves something open, this file is stricter, and only there:
//   - a row marked "apply lines" whose Alloy counterpart is not exported from
//     the package is by hand (`alloy.public` is false); since the third map
//     such rows say "refuse" themselves, and they are still listed per use;
//   - a text style the text table marks `by_hand` is by hand, whatever its row
//     says (the `text.styles` entry of `traps` says the same);
//   - a handler is renamed only where it is written in place and takes no
//     argument, when the map says the two sides hand it different things;
//   - a rename is applied only when the line points at exactly one prop of the
//     counterpart itself, and neither side of it is `children`;
//   - `--apply-guesses` is the caller's choice to apply what the map holds back
//     only because the pairing is a guess. It never passes a trap.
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

// How the map's `codemod_reason` sentences start. They are told apart the same
// way; a by-hand reason not listed here is passed on as it is written.
const ROW_GUESS = "the pairing of the two components is a guess";
const ROW_STRUCTURE = "structure:";
const ROW_NOT_EXPORTED = "Alloy does not export";
const ROW_TEXT_BY_HAND = "text style switched by hand";
const LINE_GUESS = "the pairing is a guess";
const LINE_REASONS = [
  ["attribute", "a DOM attribute"],
  ["different shape", "the value changes shape"],
  ["different shape", "the target is on another Alloy component"],
  ["value not mapped", "the values differ and there is no value map"],
  ["value not mapped", "a value needs an instruction"],
];

export const REASONS = {
  "no counterpart": "Alloy has no counterpart",
  marketing: "a marketing block, not part of the app",
  "not exported": "the Alloy counterpart is not exported from the package",
  "no transform": "the structure differs and no transform is written for it",
  composed: "built from several Alloy components, or driven by data",
  "takes Alloy's shape first":
    "bw-sds is to take Alloy's shape here first; until its props line up, by hand",
  "text by hand":
    "this text style serves several slots that Alloy draws differently",
  "no text variant": "Alloy has no Typography variant for this style",
  guess: "the map marks the pairing as a guess",
  "name trap": "the name exists in Alloy and means something else",
  "only inside": "the mapping holds only inside another component",
  structure: "switched; the structure around it is still to do by hand",
  "different shape": "the prop has a different shape in Alloy",
  "bwsds only": "Alloy has no such prop",
  "by hand": "the map says by hand",
  "several props to one": "several bw-sds props would land on one Alloy prop",
  "fixed prop": "the switch sets this prop, and the element sets it as well",
  "children to prop": "the children become a prop in Alloy",
  "prop to children": "the prop becomes children in Alloy",
  "value not mapped": "the map has no Alloy value for this value",
  "handler argument":
    "the handler takes an argument, or is not written in place, and Alloy hands it something else",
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

// ---- Traps ----------------------------------------------------------------
// `traps` in the map: names a codemod must refuse to carry over by name.
const NO_TRAPS = { components: new Map(), props: new Map() };

/** The map's component and prop traps, by bw-sds export and by Export.prop. */
export const trapIndex = (map) => {
  const index = { components: new Map(), props: new Map() };
  for (const trap of map.traps ?? []) {
    if (trap.kind === "component") index.components.set(trap.bwsds, trap);
    else if (trap.kind === "prop") index.props.set(trap.bwsds, trap);
    else if (trap.kind !== "pointer")
      throw new Error(`Unknown kind of trap in the map: "${trap.kind}"`);
  }
  return index;
};

/** One sentence for the by-hand list. */
export const trapNote = (trap) => {
  const twin = trap.alloy_same_name
    ? `Alloy's \`${trap.alloy_same_name}\` is not this: ${trap.why}`
    : capital(trap.why);
  return `${twin}${trap.use ? `. Use \`${trap.use}\`` : ""}`;
};
const capital = (text) => text.charAt(0).toUpperCase() + text.slice(1);

// What stands between a row the map lets through and a plain switch.
const guard = (row, traps) => {
  const name = row.bwsds.export;
  if (!row.alloy) return { kind: "stay", reason: "no counterpart" };
  if (!row.alloy.public) return { kind: "hand", reason: "not exported" };
  const trap = traps.components.get(name);
  if (trap && trap.alloy_same_name === row.alloy.export) {
    return { kind: "hand", reason: "name trap", note: trapNote(trap) };
  }
  if (row.text?.by_hand) return { kind: "hand", reason: "text by hand" };
  if (row.text && !row.text.alloy_variant)
    return { kind: "hand", reason: "no text variant" };
  return null;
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
  { applyGuesses = false, transforms = {}, traps = NO_TRAPS } = {},
) => {
  const name = row.bwsds.export;
  const reason = row.codemod_reason ?? "";
  if (row.codemod === "skip") return { kind: "stay", reason: "marketing" };
  if (row.codemod === "refuse") {
    // No counterpart, or one Alloy does not export yet. The second is listed
    // per use, so a person sees where the import will go once it exists.
    return reason.startsWith(ROW_NOT_EXPORTED)
      ? { kind: "hand", reason: "not exported" }
      : { kind: "stay", reason: "no counterpart" };
  }
  if (row.codemod === "apply lines") {
    if (!row.alloy) {
      throw new Error(
        `The map says "apply lines" for ${name}, which has no Alloy counterpart`,
      );
    }
    return guard(row, traps) ?? { kind: "switch", onGuess: false };
  }
  if (row.codemod !== "by hand") {
    throw new Error(
      `Unknown codemod value in the map on ${name}: "${row.codemod}"`,
    );
  }
  // By hand. A guessed pairing waits for --apply-guesses; then it is treated
  // like a row the map lets through.
  const guessed = reason.startsWith(ROW_GUESS);
  if (guessed && !applyGuesses) return { kind: "hand", reason: "guess" };
  // The map does not let a codemod apply the lines of this row one by one. A
  // hand-written transform is the way such a row is switched (its `switch`
  // says so), and the transform answers for the structure.
  if (transforms[name]?.element) {
    return { kind: "transform", transform: transforms[name] };
  }
  if (guessed) return guard(row, traps) ?? { kind: "switch", onGuess: true };
  if (reason.startsWith(ROW_STRUCTURE)) {
    return { kind: "hand", reason: "no transform", note: row.structure };
  }
  if (switchKind(row) === "takes-alloy-shape") {
    return { kind: "hand", reason: "takes Alloy's shape first" };
  }
  if (reason.startsWith(REASONS.composed))
    return { kind: "hand", reason: "composed" };
  if (reason.startsWith(ROW_TEXT_BY_HAND))
    return { kind: "hand", reason: "text by hand" };
  return { kind: "hand", reason: "by hand", note: reason };
};

// The one Alloy prop a line points at on the counterpart itself, or null when
// it points at several props or at another component.
const singleTarget = (row, line) => {
  const parts = line.alloy_parts ?? [];
  if (parts.length !== 1 || parts[0].component !== row.alloy?.export)
    return null;
  return parts[0].prop;
};

// A handler line says what each side hands the handler. Where the map's
// verdict is not that both hand over the same thing (onPress hands a
// PressEvent, onClick a DOM event), the rename is only safe on a handler that
// takes no argument; the engine checks that on each attribute.
const SAME_HANDLER = /^(same\b|read in Alloy's source)/;
export const handlerDiffers = (line) =>
  Boolean(line.handler_argument) &&
  !SAME_HANDLER.test(line.handler_argument.verdict ?? "");

const renamed = (row, line, onGuess) => {
  const to = singleTarget(row, line);
  if (to === null) return { kind: "hand", reason: "different shape" };
  if (line.bwsds === "children" && to !== "children")
    return { kind: "hand", reason: "children to prop", to };
  if (to === "children" && line.bwsds !== "children")
    return { kind: "hand", reason: "prop to children" };
  const values =
    line.values && Object.keys(line.values).length ? line.values : null;
  if (to === line.bwsds && !values) return { kind: "keep", onGuess };
  return {
    kind: "rename",
    to,
    values,
    instructions: line.value_instructions ?? {},
    onGuess,
    ...(handlerDiffers(line) ? { handler: line.handler_argument.verdict } : {}),
  };
};

/**
 * What happens to one prop of a switched element.
 *   keep    same name and values: nothing to do
 *   rename  attribute renamed to `to`; with `values`, literal values are mapped
 *           (a value found in `instructions` is for a person)
 *   hand    left as it is, listed for a person, with `reason`; with `refuse`
 *           the element that carries the prop is not switched at all
 */
export const linePlan = (
  row,
  line,
  { applyGuesses = false, traps = NO_TRAPS } = {},
) => {
  const where = `${row.bwsds.export}.${line.bwsds}`;
  // A trapped prop is never renamed. When Alloy has a prop of the same name
  // that means something else, leaving it on the switched element would carry
  // it over by name, so the element is refused.
  const trap = traps.props.get(where);
  if (trap) {
    return {
      kind: "hand",
      reason: "name trap",
      note: trapNote(trap),
      refuse: Boolean(trap.alloy_same_name),
    };
  }
  const reason = line.codemod_reason ?? "";
  switch (line.codemod) {
    case "keep":
      return { kind: "keep" };
    case "rename":
    case "map values":
    case "rename and map values":
      return renamed(row, line, false);
    case "no target":
      return { kind: "hand", reason: "bwsds only" };
    case "by hand": {
      if (reason.startsWith(LINE_GUESS)) {
        if (!applyGuesses) return { kind: "hand", reason: "guess" };
        if (line.status === "bwsds only")
          return { kind: "hand", reason: "bwsds only" };
        if (line.status === "different shape")
          return { kind: "hand", reason: "different shape" };
        return renamed(row, line, true);
      }
      const known = LINE_REASONS.find(([, start]) => reason.startsWith(start));
      return known
        ? { kind: "hand", reason: known[0] }
        : { kind: "hand", reason: "by hand", note: reason };
    }
    default:
      throw new Error(
        `Unknown codemod value in the map on ${where}: "${line.codemod}"`,
      );
  }
};

/** `name`, `name={false}`, `name={3}` or `name="value"`, as JSX. */
export const fixedProp = (name, value) =>
  value === true
    ? name
    : typeof value === "string"
      ? `${name}="${value}"`
      : `${name}={${JSON.stringify(value)}}`;

/** Short text for the "how it switches" column. */
export const describeRowPlan = (plan, row) => {
  if (plan.kind === "switch") {
    const fixed = Object.entries(row?.alloy_fixed_props ?? {})
      .map(([name, value]) => `\`${fixedProp(name, value)}\``)
      .join(" ");
    return `codemod${plan.onGuess ? " (on a guess)" : ""}${fixed ? `, with ${fixed}` : ""}`;
  }
  if (plan.kind === "transform")
    return `codemod, transform \`${plan.transform.name}\``;
  if (plan.kind === "stay") return `stays: ${REASONS[plan.reason]}`;
  return `by hand: ${REASONS[plan.reason]}`;
};
