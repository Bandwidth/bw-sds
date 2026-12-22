// Brings the bw-sds to Alloy map into the repo.
//
// The map is written by research.alignment outside this repo
// (docs/alignment-alloy-map.json, with the icon and text tables beside it).
// This script reduces it to what the repo needs and writes
// src/alloy/alloy-map.json. Nothing is corrected here: a wrong line is fixed in
// the source and imported again.
//
// Usage:
//   node scripts/alloy/import-map.mjs <path to alignment-alloy-map.json>
//
// What is kept, dropped and renamed is listed in `meta.shape` of the output.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const sourcePath = process.argv[2];
if (!sourcePath || !existsSync(sourcePath)) {
  console.error(
    "Usage: node scripts/alloy/import-map.mjs <path to alignment-alloy-map.json>",
  );
  process.exit(1);
}

const readJson = (path) => JSON.parse(readFileSync(path, "utf8"));
const source = readJson(sourcePath);
const problems = [];

// The icon and text tables live in files beside the map; the map names them.
const beside = (key, fallback) =>
  join(dirname(sourcePath), source.meta?.related_files?.[key] ?? fallback);
const iconsPath = beside("icons", "alignment-alloy-icons.json");
const textPath = beside("text styles", "alignment-alloy-text.json");
for (const path of [iconsPath, textPath]) {
  if (!existsSync(path)) problems.push(`missing ${path}`);
}
for (const key of [
  "meta",
  "components",
  "exports",
  "icons",
  "text",
  "traps",
  "navigation",
]) {
  if (!source[key]) problems.push(`the map has no "${key}"`);
}
if (!source.meta?.for_a_codemod) {
  problems.push(
    "the map has no meta.for_a_codemod: it is older than the codemod fields this importer reads",
  );
}
if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
const iconSource = readJson(iconsPath);
const textSource = readJson(textPath);

// The values the tooling knows. An unknown one stops the import, so a new
// value in the source is noticed here and not half-way through a codemod run.
const ROW_CODEMOD = ["apply lines", "by hand", "refuse", "skip"];
const LINE_CODEMOD = [
  "keep",
  "rename",
  "map values",
  "rename and map values",
  "by hand",
  "no target",
];
const filled = (value) =>
  value !== null &&
  value !== undefined &&
  (typeof value !== "object" || Object.keys(value).length > 0);

// ---- Prop lines -----------------------------------------------------------
// One line per bw-sds prop. Lines for props only Alloy has are counted, and
// the required ones are named, because a switched element must supply them.
const propLine = (line, where) => {
  if (!LINE_CODEMOD.includes(line.codemod)) {
    problems.push(`${where}.${line.bwsds}: codemod is "${line.codemod}"`);
  }
  const out = {
    bwsds: line.bwsds,
    alloy: line.alloy,
    status: line.status,
    codemod: line.codemod,
    ...(line.codemod_reason ? { codemod_reason: line.codemod_reason } : {}),
    auto: line.auto ?? false,
    confidence: line.confidence,
  };
  if (filled(line.values)) out.values = line.values;
  if (filled(line.value_instructions)) {
    out.value_instructions = line.value_instructions;
  }
  if (filled(line.values_not_mapped)) {
    out.values_not_mapped = line.values_not_mapped;
  }
  if (line.bwsds_values) out.bwsds_values = line.bwsds_values;
  if (line.alloy_values) out.alloy_values = line.alloy_values;
  if (line.alloy_parts?.length) {
    out.alloy_parts = line.alloy_parts.map(({ component, prop, check }) => ({
      component,
      prop,
      check,
    }));
  }
  out.inherited = Boolean(line.inherited);
  if (line.used_in_bwsds !== undefined) out.used_in_bwsds = line.used_in_bwsds;
  if (line.dom_attribute) out.dom_attribute = true;
  // Added by the third map: what each side hands a handler, a rename that is
  // more than a rename, component names per value, and what may be done with
  // a literal value on a by-hand line.
  if (line.handler_argument) out.handler_argument = line.handler_argument;
  if (line.more_than_a_rename) out.more_than_a_rename = true;
  if (filled(line.alloy_component_by_value)) {
    out.alloy_component_by_value = line.alloy_component_by_value;
  }
  if (line.codemod_for_listed_values) {
    out.codemod_for_listed_values = line.codemod_for_listed_values;
  }
  out.note = line.note ?? "";
  return out;
};

const reduceProps = (props, where) => {
  const alloyOnly = props.filter((line) => line.status === "alloy only");
  for (const line of alloyOnly) {
    if (line.codemod !== "none") {
      problems.push(
        `${where}: Alloy-only ${line.alloy} has codemod "${line.codemod}"`,
      );
    }
  }
  return {
    props: props
      .filter((line) => line.status !== "alloy only")
      .map((line) => propLine(line, where)),
    alloy_only: {
      count: alloyOnly.length,
      required: alloyOnly
        .filter((line) => !line.alloy_optional)
        .map((line) => line.alloy),
    },
  };
};

// What the map says a codemod may do with a row, and the facts that go with
// it. The same on a Figma component's row and on its export's row.
const gate = (row, where) => {
  if (!ROW_CODEMOD.includes(row.codemod)) {
    problems.push(`${where}: codemod is "${row.codemod}"`);
  }
  return {
    codemod: row.codemod,
    ...(row.codemod_reason ? { codemod_reason: row.codemod_reason } : {}),
    ...(filled(row.gap) ? { gap: row.gap } : {}),
  };
};

// ---- Exports (what the codemod keys on) -----------------------------------
const exportsOut = {};
for (const [name, row] of Object.entries(source.exports)) {
  if (row.bwsds?.export !== name) {
    problems.push(`exports.${name}: bwsds.export is ${row.bwsds?.export}`);
  }
  exportsOut[name] = {
    bwsds: row.bwsds,
    alloy: row.alloy,
    nearest: row.nearest,
    match: row.match,
    confidence: row.confidence,
    origin: row.origin,
    switch: row.switch,
    ...gate(row, `exports.${name}`),
    ...(filled(row.structure) ? { structure: row.structure } : {}),
    ...(filled(row.only_inside) ? { only_inside: row.only_inside } : {}),
    ...(filled(row.alloy_fixed_props)
      ? { alloy_fixed_props: row.alloy_fixed_props }
      : {}),
    ...(filled(row.alloy_target_shared_with)
      ? { alloy_target_shared_with: row.alloy_target_shared_with }
      : {}),
    figma_nodes: row.figma_nodes,
    basis: row.basis,
    note: row.note,
    ...(row.text ? { text: row.text } : {}),
    ...reduceProps(row.props, `exports.${name}`),
  };
}

// ---- Components (one row per Figma component) ------------------------------
// A row whose export is in `exports` leaves note, basis and props there.
const componentsOut = source.components.map((row) => {
  const exportName = row.bwsds?.export ?? null;
  const inExports = exportName !== null && exportName in exportsOut;
  if (exportName !== null && !inExports) {
    problems.push(`${row.figma_name}: export ${exportName} is not in exports`);
  }
  const out = {
    figmaNode: row.figma_node,
    figma_name: row.figma_name,
    level: row.level,
    finished_in_bwsds: row.finished_in_bwsds,
    bwsds: row.bwsds,
    ...(row.planned_export ? { planned_export: row.planned_export } : {}),
    alloy: row.alloy,
    nearest: row.nearest,
    match: row.match,
    confidence: row.confidence,
    origin: row.origin,
    switch: row.switch,
    ...gate(row, row.figma_name),
  };
  if (inExports) {
    // The export's row is the one the tooling reads; the two must agree.
    const exported = exportsOut[exportName];
    for (const key of ["codemod", "codemod_reason", "gap", "switch"]) {
      if ((out[key] ?? null) !== (exported[key] ?? null)) {
        problems.push(
          `${row.figma_name}: ${key} is not the same as on exports.${exportName}`,
        );
      }
    }
  } else {
    out.basis = row.basis;
    out.note = row.note;
    Object.assign(out, reduceProps(row.props ?? [], row.figma_name));
  }
  return out;
});

// ---- Icons ----------------------------------------------------------------
const iconNames = {};
for (const icon of iconSource.icons) iconNames[icon.bwsds] = icon.alloy ?? null;
for (const name of source.icons.exports ?? []) {
  if (!(name in iconNames))
    problems.push(`icon ${name} is not in the icon table`);
}
if (!source.icons.bwsds_module) problems.push("icons.bwsds_module is missing");
const iconsOut = {
  bwsds: source.icons.bwsds,
  bwsds_module: source.icons.bwsds_module,
  alloy: source.icons.alloy,
  alloy_prop: source.icons.alloy_prop,
  alloy_import: source.meta.alloy.package,
  rule: source.icons.rule,
  confidence: source.icons.confidence,
  note: source.icons.note,
  checked: iconSource.meta.checked,
  totals: source.icons.totals,
  same_name_different_picture: source.icons.same_name_different_picture.map(
    ({ bwsds, feather, use_in_alloy, not_this }) => ({
      bwsds,
      feather,
      use_in_alloy,
      not_this,
    }),
  ),
  missing_brand_logos: source.icons.missing_brand_logos.map((i) => i.bwsds),
  missing_others: source.icons.missing_others.map((i) => i.bwsds),
  names: iconNames,
};
for (const trap of iconsOut.same_name_different_picture) {
  if (iconNames[trap.bwsds] !== trap.use_in_alloy) {
    problems.push(
      `icon ${trap.bwsds}: the table says ${iconNames[trap.bwsds]}, the trap list says ${trap.use_in_alloy}`,
    );
  }
}

// ---- Traps ----------------------------------------------------------------
// Names a codemod must not carry over by name. A component or a prop trap
// names a bw-sds export (or Export.prop); a pointer names another list.
for (const [index, trap] of source.traps.entries()) {
  if (!["component", "prop", "pointer"].includes(trap.kind)) {
    problems.push(`traps[${index}]: kind is "${trap.kind}"`);
  } else if (trap.kind !== "pointer") {
    const [name] = String(trap.bwsds).split(".");
    if (!(name in exportsOut)) {
      problems.push(`traps[${index}]: ${trap.bwsds} is not in exports`);
    }
  }
}

// ---- Output ---------------------------------------------------------------
const output = {
  meta: {
    about:
      "The bw-sds to Alloy map. Generated by scripts/alloy/import-map.mjs; do not edit by hand. A wrong line is corrected in the source (research.alignment) and imported again.",
    source: {
      file: basename(sourcePath),
      generated: source.meta.generated,
      author: source.meta.author,
      bwsds: source.meta.bwsds,
      alloy: source.meta.alloy,
      icons: {
        file: basename(iconsPath),
        generated: iconSource.meta.generated,
        alloy_commit: iconSource.meta.alloy_commit,
      },
      text: {
        file: basename(textPath),
        generated: textSource.meta.generated,
        bwsds_commit: textSource.meta.bwsds_commit,
        alloy_commit: textSource.meta.alloy_commit,
      },
    },
    decisions: source.meta.decisions,
    decided_by: source.meta.decided_by,
    match_values: source.meta.match_values,
    confidence_values: source.meta.confidence_values,
    prop_status_values: source.meta.prop_status_values,
    prop_check: source.meta.prop_check,
    for_a_codemod: source.meta.for_a_codemod,
    shape: {
      components:
        "one row per Figma component; `figmaNode` is the source's `figma_node`. A row whose `bwsds.export` is a key of `exports` leaves `basis`, `note`, `props` and `alloy_only` there; a row without an export (not built when the map was made) carries them itself",
      exports:
        "keyed by bw-sds export name: what the codemod reads. `props` has one line per bw-sds prop: bwsds, alloy, status, codemod, codemod_reason, auto, confidence, values (bw-sds value to plain Alloy value), value_instructions (bw-sds value to an instruction for a person), values_not_mapped, bwsds_values, alloy_values, alloy_parts (Alloy component, prop, and how the prop was found: declared, in source, not found, not read), inherited, used_in_bwsds (how often bw-sds code passes an inherited prop), dom_attribute, handler_argument (what each side hands a handler, and a verdict), more_than_a_rename, alloy_component_by_value, codemod_for_listed_values, note",
      codemod:
        "the gate, as `meta.for_a_codemod` describes it. On a row: apply lines, by hand, refuse, skip, with `codemod_reason`. On a prop line: keep, rename, map values, rename and map values, by hand, no target, with `codemod_reason`. The importer stops on any other value",
      row_facts:
        "on a row of `exports`, when the source has them: `structure` (the props map but the structure differs), `gap` (for a row with no counterpart: native element, built into an Alloy component, compose from Alloy components, Alloy lacks it), `only_inside` (the mapping holds only inside these bw-sds parents), `alloy_fixed_props` (props to set on the Alloy side whatever the bw-sds props are), `alloy_target_shared_with` (other bw-sds exports that point at the same Alloy export)",
      auto: "`auto` on a prop line is the source's flag: true when the line was derived by the generator (same name on both sides, or a react-aria convention name), false when it was written by hand. It is not permission; `codemod` is",
      traps:
        "names a codemod must refuse to carry over by name: `kind` component (bwsds, alloy_same_name, use), prop (the same with Export.prop) or pointer (to the icon and text lists)",
      navigation:
        "the keys of one Alloy navigation entry, which of MainNav and SubNav applies to which bw-sds component, and how the bw-sds keys and element props become keys of an entry; copied whole",
      icons:
        "`names` maps each bw-sds icon export to the Alloy icon name, or null when Alloy has none; the 13 names that draw something else in Alloy are listed first",
      text: "the text table of the map: decision, the by-hand styles, one line per style, and the slot table",
      dropped: [
        "prop lines with status `alloy only` (props only Alloy has): kept as `alloy_only.count` and the names of the required ones in `alloy_only.required`",
        "on prop lines: `bwsds_optional`, `alloy_optional`, `used_in_files` and the `check` sentence (the same fact is the `check` word on each of `alloy_parts`); `values`, `value_instructions`, `values_not_mapped`, `bwsds_values`, `alloy_values`, `alloy_parts`, `alloy_component_by_value` and `codemod_reason` are left out when empty, `dom_attribute` and `more_than_a_rename` when false, `handler_argument` and `codemod_for_listed_values` when not set; of `alloy_parts` the files Alloy passes the prop in (`passed_in`) are dropped",
        "on rows: `structure`, `gap`, `only_inside`, `alloy_fixed_props`, `alloy_target_shared_with` and `codemod_reason` are left out when null or empty; a Figma component's row carries only `codemod`, `codemod_reason` and `gap` of these (the rest is on its export's row, and the importer checks the two agree)",
        "`checks` (the lead's check of Lighthouse prop names): it stays in the source",
        "`alloy_without_bwsds`: reduced to export names",
        "icons: per icon only the Alloy name is kept; where bw-sds uses each icon, the Feather name and the icon set are dropped",
        "text: the per-style measures and the Alloy variant list of the text file are not copied; the map's own `text` block is",
      ],
    },
  },
  totals: source.totals,
  components: componentsOut,
  exports: exportsOut,
  icons: iconsOut,
  text: source.text,
  traps: source.traps,
  navigation: source.navigation,
  alloy_without_bwsds: source.alloy_without_bwsds.map((row) => row.export),
};

if (problems.length) {
  console.error(`Not written, ${problems.length} problem(s):`);
  console.error(problems.join("\n"));
  process.exit(1);
}

// One component row, one prop line and one icon per line, so a diff of the
// file reads line by line.
const INLINE = new Set([
  "bwsds",
  "alloy",
  "alloy_only",
  "figma_nodes",
  "text",
  "only_inside",
  "alloy_fixed_props",
  "alloy_target_shared_with",
]);
const write = (value, indent, key) => {
  const pad = "  ".repeat(indent);
  if (value === null || typeof value !== "object") return JSON.stringify(value);
  if (Array.isArray(value)) {
    if (value.length === 0) return "[]";
    const oneLine =
      key === "props" ||
      key === "components" ||
      key === "same_name_different_picture" ||
      key === "traps" ||
      key === "item_keys" ||
      key === "slots" ||
      key === "styles" ||
      value.every((item) => item === null || typeof item !== "object");
    const items = value.map((item) =>
      oneLine && typeof item === "object"
        ? JSON.stringify(item)
        : write(item, indent + 1),
    );
    if (oneLine && items.join(", ").length <= 100 && key !== "props") {
      return `[${items.join(", ")}]`;
    }
    return `[\n${items.map((item) => `${pad}  ${item}`).join(",\n")}\n${pad}]`;
  }
  const entries = Object.entries(value);
  if (entries.length === 0) return "{}";
  const body = entries.map(([name, item]) => {
    const text =
      INLINE.has(name) && indent > 0
        ? JSON.stringify(item)
        : write(item, indent + 1, name);
    return `${pad}  ${JSON.stringify(name)}: ${text}`;
  });
  return `{\n${body.join(",\n")}\n${pad}}`;
};

const outPath = join(root, "src/alloy/alloy-map.json");
mkdirSync(dirname(outPath), { recursive: true });
const text = `${write(output, 0)}\n`;
JSON.parse(text);
writeFileSync(outPath, text);

const lines = Object.values(exportsOut).reduce(
  (n, row) => n + row.props.length,
  0,
);
console.log(
  [
    `Wrote src/alloy/alloy-map.json (${Math.round(text.length / 1024)} KB)`,
    `  source generated ${source.meta.generated}; bw-sds ${source.meta.bwsds.commit}, Alloy ${source.meta.alloy.commit}`,
    `  ${componentsOut.length} Figma components, ${Object.keys(exportsOut).length} exports, ${lines} prop lines, ${Object.keys(iconNames).length} icons`,
  ].join("\n"),
);
