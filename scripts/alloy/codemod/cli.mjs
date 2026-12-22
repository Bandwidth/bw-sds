// Switches files from bw-sds components to Alloy, by src/alloy/alloy-map.json.
//
// Usage:
//   npm run alloy:codemod -- <files, folders or globs> [--write] [--apply-guesses] [--json]
//
//   (no flag)        dry run: prints what would change and the by-hand list
//   --write          changes the files (and runs Prettier on them when it is installed)
//   --apply-guesses  also applies the rows and prop lines the map holds back
//                    only because the pairing is a guess (never a trap)
//   --json           prints the result as JSON instead of text
//
// What is applied and what is left for a person is decided in
// ../lib/rules.mjs and described in ALLOY-MAPPING.md.
import {
  existsSync,
  globSync,
  readFileSync,
  readdirSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { join, relative, resolve } from "node:path";
import { REASONS, loadMap } from "../lib/rules.mjs";
import { convert } from "./engine.mjs";
import { transforms } from "./transforms/index.mjs";

const args = process.argv.slice(2);
const flags = new Set(args.filter((arg) => arg.startsWith("--")));
const patterns = args.filter((arg) => !arg.startsWith("--"));
const known = ["--write", "--apply-guesses", "--json"];
const strange = [...flags].filter((flag) => !known.includes(flag));
if (!patterns.length || strange.length) {
  if (strange.length) console.error(`Unknown option: ${strange.join(", ")}`);
  console.error(
    "Usage: npm run alloy:codemod -- <files, folders or globs> [--write] [--apply-guesses] [--json]",
  );
  process.exit(1);
}

const SOURCE = /\.(tsx|ts|jsx|js)$/;
const walk = (dir, out = []) => {
  for (const name of readdirSync(dir)) {
    if (name === "node_modules" || name.startsWith(".")) continue;
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path, out);
    else if (SOURCE.test(name) && !name.endsWith(".d.ts")) out.push(path);
  }
  return out;
};
const files = new Set();
for (const pattern of patterns) {
  if (existsSync(pattern)) {
    if (statSync(pattern).isDirectory())
      walk(pattern).forEach((file) => files.add(resolve(file)));
    else files.add(resolve(pattern));
  } else {
    const found = globSync(pattern).filter((file) => SOURCE.test(file));
    if (!found.length) console.error(`Nothing matches ${pattern}`);
    found.forEach((file) => files.add(resolve(file)));
  }
}
if (!files.size) process.exit(1);

const map = loadMap();
const options = { applyGuesses: flags.has("--apply-guesses"), transforms };
const write = flags.has("--write");
const shown = (file) => relative(process.cwd(), file) || file;

const prettier = write ? await import("prettier").catch(() => null) : null;
const format = async (file, text) => {
  if (!prettier) return text;
  const config = await prettier.resolveConfig(file);
  return prettier.format(text, { ...config, filepath: file });
};

const results = [];
for (const file of [...files].sort()) {
  const text = readFileSync(file, "utf8");
  let result;
  try {
    result = convert(text, file, map, options);
  } catch (error) {
    results.push({ file: shown(file), error: error.message });
    continue;
  }
  if (write && result.changed)
    writeFileSync(file, await format(file, result.output));
  const { output: _output, ...rest } = result;
  results.push({ file: shown(file), ...rest });
}

// ---- Totals ---------------------------------------------------------------
const total = {
  files: results.length,
  filesChanged: results.filter((result) => result.changed).length,
  failed: results.filter((result) => result.error).length,
  elements: 0,
  textStyles: 0,
  icons: 0,
  transformed: 0,
  parts: 0,
  fixedProps: 0,
  propsRenamed: 0,
  valuesMapped: 0,
  childrenToProp: 0,
  valueReferences: 0,
  onGuess: 0,
  byHand: 0,
  byHandByReason: {},
  checks: 0,
  stays: {},
  unknown: {},
};
for (const result of results) {
  if (result.error) continue;
  for (const [key, value] of Object.entries(result.stats)) total[key] += value;
  total.byHand += result.byHand.length;
  total.checks += result.checks.length;
  for (const entry of result.byHand) {
    total.byHandByReason[entry.reason] =
      (total.byHandByReason[entry.reason] ?? 0) + 1;
  }
  for (const [name, { reason, uses }] of Object.entries(result.stays)) {
    total.stays[name] ??= { reason, uses: 0 };
    total.stays[name].uses += uses;
  }
  for (const name of result.unknown)
    total.unknown[name] = (total.unknown[name] ?? 0) + 1;
}
total.switched =
  total.elements +
  total.textStyles +
  total.icons +
  total.transformed +
  total.parts;

// A pipe takes a long report in pieces; leaving before the last piece is
// written cuts the report short, so the exit waits for the write.
const finish = async (text) => {
  await new Promise((resolve) => process.stdout.write(`${text}\n`, resolve));
  process.exit(total.failed ? 1 : 0);
};

if (flags.has("--json")) {
  await finish(
    JSON.stringify(
      {
        options: { write, applyGuesses: options.applyGuesses },
        total,
        results,
      },
      null,
      2,
    ),
  );
}

// ---- Report ---------------------------------------------------------------
const out = [];
const source = map.meta.source;
out.push(
  `bw-sds to Alloy, ${write ? "writing" : "dry run"}${options.applyGuesses ? ", guesses applied" : ""}. Map of ${source.generated} (bw-sds ${source.bwsds.commit}, Alloy ${source.alloy.commit}).`,
  "",
);
for (const result of results) {
  if (result.error) {
    out.push(`${result.file}`, `  not converted: ${result.error}`, "");
    continue;
  }
  const { stats } = result;
  const switched =
    stats.elements +
    stats.textStyles +
    stats.icons +
    stats.transformed +
    stats.parts;
  if (!result.changed && !result.byHand.length) continue;
  out.push(result.file);
  out.push(
    `  switched ${switched} element(s): ${stats.elements} by rename, ${stats.transformed} by transform (and ${stats.parts} inside them), ${stats.textStyles} text, ${stats.icons} icon(s); ${stats.propsRenamed} prop(s) renamed, ${stats.fixedProps} fixed prop(s) set, ${stats.valuesMapped} value(s) mapped, ${stats.childrenToProp} children moved to a prop`,
  );
  if (result.byHand.length) {
    out.push("  by hand:");
    for (const entry of result.byHand) {
      out.push(
        `    ${result.file}:${entry.line}  ${entry.component}${entry.prop ? `  ${entry.prop}` : ""}  [${entry.reason}]  ${entry.note}`,
      );
    }
  }
  if (result.checks.length) {
    out.push("  changed, and worth a look:");
    for (const entry of result.checks) {
      out.push(
        `    ${result.file}:${entry.line}  ${entry.component}${entry.prop ? `  ${entry.prop}` : ""}  [${entry.why}]  ${entry.note}`,
      );
    }
  }
  out.push("");
}

out.push("Summary");
out.push(
  `  files: ${total.files} read, ${total.filesChanged} ${write ? "changed" : "would change"}${total.failed ? `, ${total.failed} failed` : ""}`,
);
out.push(
  `  elements switched: ${total.switched} (${total.elements} by rename, ${total.transformed} by transform and ${total.parts} inside them, ${total.textStyles} text styles, ${total.icons} icons)`,
);
out.push(
  `  props renamed: ${total.propsRenamed}; fixed props set: ${total.fixedProps}; values mapped: ${total.valuesMapped}; children moved to a prop: ${total.childrenToProp}; names renamed outside elements: ${total.valueReferences}`,
);
if (total.onGuess) out.push(`  applied on a guess: ${total.onGuess}`);
out.push(`  by hand: ${total.byHand}`);
for (const [reason, n] of Object.entries(total.byHandByReason).sort(
  (a, b) => b[1] - a[1],
)) {
  out.push(`    ${String(n).padStart(4)}  ${reason}: ${REASONS[reason] ?? ""}`);
}
out.push(`  changed, and worth a look: ${total.checks}`);
const staying = (reason) =>
  Object.entries(total.stays)
    .filter(([, value]) => value.reason === reason)
    .map(([name, value]) => `${name} (${value.uses})`)
    .sort();
for (const reason of ["no counterpart", "marketing"]) {
  const names = staying(reason);
  if (names.length) {
    out.push(`  left as they are, ${REASONS[reason]}: ${names.join(", ")}`);
  }
}
const unknown = Object.keys(total.unknown).sort();
if (unknown.length) {
  out.push(
    `  imported from bw-sds and not in the map (left as they are): ${unknown.join(", ")}`,
  );
}
if (write && !prettier)
  out.push("  Prettier was not found: format the changed files.");
if (!write) out.push("  Nothing was written. Add --write to change the files.");
await finish(out.join("\n"));
