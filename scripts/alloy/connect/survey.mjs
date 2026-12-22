// Which bw-sds components can get an Alloy Code Connect file, and why the
// others cannot. Nothing is written.
//
//   npm run alloy:connect:survey            the table and the totals
//   npm run alloy:connect:survey -- --json  the same as JSON
//
// A component can get one when its React file (src/figma/**/*.figma.ts), run
// for every combination of its Figma properties (src/figma/inventory.json),
// always gives a snippet the codemod converts completely: default rules, no
// guesses, nothing on the by-hand list, no bw-sds element left in it. The run
// uses a stand-in for the Figma API (./render.mjs).
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { convert } from "../codemod/engine.mjs";
import { transforms } from "../codemod/transforms/index.mjs";
import {
  REASONS,
  loadMap,
  repoRoot,
  rowPlan,
  trapIndex,
} from "../lib/rules.mjs";
import { combinations, render } from "./render.mjs";

const read = (path) => readFileSync(join(repoRoot, path), "utf8");
const walk = (dir, out = []) => {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path, out);
    else if (name.endsWith(".figma.ts")) out.push(path);
  }
  return out;
};

const map = loadMap();
const traps = trapIndex(map);
const inventory = new Map(
  JSON.parse(read("src/figma/inventory.json")).components.map((entry) => [
    entry.id,
    entry,
  ]),
);
const substitutions = JSON.parse(read("figma.config.json")).codeConnect
  .documentUrlSubstitutions;
const nodeOf = (placeholder) =>
  (substitutions[placeholder] ?? "")
    .match(/node-id=([\d:-]+)/)?.[1]
    ?.replace("-", ":");
const byNode = new Map(map.components.map((row) => [row.figmaNode, row]));
const BWSDS = new Set(
  Object.values(map.exports).map((row) => row.bwsds.import),
);
BWSDS.add(map.icons.bwsds_module);

// One React file: can its snippet always be converted completely?
const surveyFile = (file) => {
  const text = readFileSync(file, "utf8");
  const node = nodeOf(text.match(/^\/\/ url=(\S+)/m)?.[1]);
  const component = byNode.get(node);
  const result = {
    file: relative(repoRoot, file),
    node,
    name: component?.figma_name ?? "",
    bwsds: component?.bwsds?.export ?? "",
    alloy: component?.alloy?.export ?? "",
  };
  if (!component) return { ...result, verdict: "no row in the map" };
  const row = result.bwsds ? map.exports[result.bwsds] : null;
  if (!row) {
    return { ...result, verdict: "the map's row names no bw-sds export" };
  }
  const plan = rowPlan(row, { transforms, traps });
  if (plan.kind === "stay" || plan.kind === "hand") {
    return { ...result, verdict: plan.reason, why: [REASONS[plan.reason]] };
  }
  const entry = inventory.get(node);
  if (!entry) return { ...result, verdict: "not in the inventory" };

  const why = new Set();
  let ran = 0;
  for (const values of combinations(entry.props)) {
    let snippet;
    try {
      snippet = render(text, values);
    } catch (error) {
      why.add(`the template could not be run: ${error.message}`);
      continue;
    }
    ran += 1;
    const source = `${snippet.imports.join("\n")}\nexport const example = (<>\n${snippet.example}\n</>);\n`;
    let converted;
    try {
      converted = convert(source, "example.tsx", map, { transforms });
    } catch (error) {
      why.add(`the snippet could not be read: ${error.message}`);
      continue;
    }
    for (const entry of converted.byHand) {
      why.add(
        `${entry.component}${entry.prop ? ` ${entry.prop}` : ""}: ${entry.reason}`,
      );
    }
    for (const [name, stay] of Object.entries(converted.stays)) {
      why.add(`${name}: ${stay.reason}`);
    }
    for (const name of converted.unknown) why.add(`${name}: not in the map`);
    // Every element left must come from an Alloy import.
    const imported = new Set();
    for (const match of converted.output.matchAll(
      /import \{([^}]*)\} from "([^"]+)"/g,
    )) {
      for (const specifier of match[1].split(",")) {
        const local = specifier.trim().split(" as ").pop();
        if (!local) continue;
        if (BWSDS.has(match[2])) why.add(`${local}: still from bw-sds`);
        else imported.add(local);
      }
    }
    for (const match of converted.output.matchAll(/<([A-Z]\w*)/g)) {
      if (match[1] !== "Nested" && !imported.has(match[1])) {
        why.add(`${match[1]}: used in the snippet without an import`);
      }
    }
  }
  return why.size
    ? { ...result, verdict: "by hand", why: [...why] }
    : { ...result, verdict: "can get a file", combinations: ran };
};

const results = walk(join(repoRoot, "src/figma")).sort().map(surveyFile);
const totals = {};
for (const result of results) {
  totals[result.verdict] = (totals[result.verdict] ?? 0) + 1;
}
const iconNames = Object.values(map.icons.names);
const icons = {
  total: iconNames.length,
  withAlloyName: iconNames.filter(Boolean).length,
  none: iconNames.filter((name) => !name).length,
};

if (process.argv.includes("--json")) {
  console.log(JSON.stringify({ totals, icons, results }, null, 1));
} else {
  for (const result of results) {
    console.log(
      `${result.verdict === "can get a file" ? "yes" : "no "}  ${result.file.replace("src/figma/", "")}  ${result.bwsds || "-"} -> ${result.alloy || "-"}  ${
        result.verdict === "can get a file"
          ? `(${result.combinations} combination(s) run)`
          : `${result.verdict}${result.verdict === "by hand" ? `: ${result.why.join("; ")}` : ""}`
      }`,
    );
  }
  console.log(`\n${results.length} React Code Connect files`);
  for (const [verdict, count] of Object.entries(totals).sort(
    (a, b) => b[1] - a[1],
  )) {
    console.log(`${String(count).padStart(5)}  ${verdict}`);
  }
  console.log(
    `\nIcons: ${icons.withAlloyName} of ${icons.total} have a name in Alloy's icon set, ${icons.none} have none.`,
  );
}
