// Coverage check: is every component on the Figma Atomic page built, shown and
// connected in this repo?
//
// A Figma component counts as covered when all five hold:
//   react   a Code Connect file names a React export that exists under src/ui
//   story   a story whose title starts with the component's Figma level uses that export
//   cc      a .figma.ts file whose `// url=` placeholder resolves to the component's node
//   props   that file reads only properties and values Figma has, lists every variant
//           value, and every Figma property is read or declared `// Not mapped: "Name": why`
//   alloy   src/alloy/alloy-map.json has an entry for the component's node id
//
// Usage:
//   node scripts/coverage/check.mjs               full table, exit 0
//   node scripts/coverage/check.mjs --errors-only  only broken things, exit 1 if any
//   node scripts/coverage/check.mjs --json         machine-readable result
//   node scripts/coverage/check.mjs --strict       exit 1 unless everything is covered
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const args = new Set(process.argv.slice(2));

const walk = (dir, test, out = []) => {
  if (!existsSync(dir)) return out;
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path, test, out);
    else if (test(name)) out.push(path);
  }
  return out;
};
const rel = (path) => relative(root, path);
const read = (path) => readFileSync(path, "utf8");

// ---- Figma side -----------------------------------------------------------
const inventory = JSON.parse(read(join(root, "src/figma/inventory.json")));
const byNode = new Map();
for (const component of inventory.components) {
  byNode.set(component.id, component);
  for (const variant of component.variants) byNode.set(variant, component);
}

const config = JSON.parse(read(join(root, "figma.config.json")));
const substitutions = config.codeConnect.documentUrlSubstitutions;
const nodeOfUrl = (url) => {
  const match = /node-id=(\d+)[-:](\d+)/.exec(url ?? "");
  return match ? `${match[1]}:${match[2]}` : null;
};

// ---- Code side ------------------------------------------------------------
const exportsByName = new Map();
for (const file of walk(join(root, "src/ui"), (n) => /\.tsx?$/.test(n))) {
  const text = read(file);
  for (const m of text.matchAll(
    /export\s+(?:default\s+)?(?:async\s+)?(?:function|const|class)\s+([A-Z]\w*)/g,
  )) {
    exportsByName.set(m[1], rel(file));
  }
  for (const m of text.matchAll(/export\s*\{([^}]+)\}/g)) {
    for (const name of m[1].split(",")) {
      const exported = name.trim().split(/\s+as\s+/).pop();
      if (/^[A-Z]\w*$/.test(exported)) exportsByName.set(exported, rel(file));
    }
  }
}

const stories = walk(join(root, "src/stories"), (n) =>
  /\.stories\.tsx$/.test(n),
).map((file) => {
  const text = read(file);
  return { file: rel(file), text, title: /title:\s*"([^"]+)"/.exec(text)?.[1] ?? "" };
});
const storyFor = (level, name) =>
  stories.find(
    (s) =>
      s.title.startsWith(`${level}/`) &&
      new RegExp(`<${name}[\\s/>]|component:\\s*${name}\\b`).test(s.text),
  );

const alloyMapPath = join(root, "src/alloy/alloy-map.json");
const alloyNodes = new Set(
  existsSync(alloyMapPath)
    ? JSON.parse(read(alloyMapPath)).components.map((c) => c.figmaNode)
    : [],
);

// ---- Code Connect files ---------------------------------------------------
// Returns the top-level keys of the object literal that starts at `start` ("{").
const objectKeys = (text, start) => {
  const keys = [];
  let depth = 0;
  let expectKey = false;
  for (let i = start; i < text.length; i++) {
    const ch = text[i];
    if (ch === '"' || ch === "'" || ch === "`") {
      let j = i + 1;
      while (j < text.length && text[j] !== ch) j += text[j] === "\\" ? 2 : 1;
      if (depth === 1 && expectKey && ch !== "`") {
        if (/^\s*:/.test(text.slice(j + 1))) keys.push(text.slice(i + 1, j));
        expectKey = false;
      }
      i = j;
    } else if (ch === "{" || ch === "(" || ch === "[") {
      depth++;
      if (depth === 1) expectKey = true;
    } else if (ch === "}" || ch === ")" || ch === "]") {
      depth--;
      if (depth === 0) return keys;
    } else if (ch === "," && depth === 1) {
      expectKey = true;
    } else if (depth === 1 && expectKey && /[A-Za-z_$0-9]/.test(ch)) {
      const m = /^[\w$]+(?=\s*:)/.exec(text.slice(i));
      if (m) {
        keys.push(m[0]);
        i += m[0].length - 1;
      }
      expectKey = false;
    }
  }
  return keys;
};

const READS = /(?:\binstance|figma\.selectedInstance)\s*\.\s*(getEnum|getString|getBoolean|getInstanceSwap|getSlot|getPropertyValue)\(\s*(["'])(.*?)\2/g;

const filesByComponent = new Map();
const orphanFiles = [];
for (const file of walk(join(root, "src/figma"), (n) => /\.figma\.ts$/.test(n))) {
  const text = read(file);
  const url = /^\/\/ url=(.+)$/m.exec(text)?.[1].trim();
  if (!url) continue; // batch files (icons)
  const componentName = /^\/\/ component=(.+)$/m.exec(text)?.[1].trim();
  const source = /^\/\/ source=(.+)$/m.exec(text)?.[1].trim() ?? "";
  const entry = { file: rel(file), url, componentName, source, errors: [], gaps: [] };

  const resolved = url.startsWith("<") ? substitutions[url] : url;
  if (!resolved) entry.errors.push(`placeholder ${url} is not in figma.config.json`);
  const node = nodeOfUrl(resolved);
  const component = node ? byNode.get(node) : null;
  if (resolved && !component) {
    entry.node = node;
    orphanFiles.push(entry);
    continue;
  }
  if (!component) {
    orphanFiles.push(entry);
    continue;
  }
  if (node !== component.id)
    entry.gaps.push(`placeholder points at variant ${node}, not the set ${component.id}`);
  if (!componentName) entry.errors.push("no `// component=` header");
  else if (!exportsByName.has(componentName))
    entry.errors.push(`\`${componentName}\` is not exported under src/ui`);
  if (!source.includes("Bandwidth/bw-sds"))
    entry.minor = "`// source=` does not point at Bandwidth/bw-sds";

  const propsByName = new Map(component.props.map((p) => [p.name, p]));
  const readProps = new Set();
  const enumKeys = new Map();
  for (const m of text.matchAll(READS)) {
    const [, method, , name] = m;
    const prop = propsByName.get(name);
    if (!prop) {
      entry.errors.push(`${method}("${name}"): Figma has no property "${name}"`);
      continue;
    }
    readProps.add(name);
    if (method === "getEnum") {
      const brace = text.indexOf("{", m.index + m[0].length);
      const keys = objectKeys(text, brace);
      if (prop.type !== "VARIANT") {
        entry.errors.push(`getEnum("${name}"): the property is ${prop.type}, not a variant`);
        continue;
      }
      for (const key of keys) {
        if (!prop.options.includes(key))
          entry.errors.push(`getEnum("${name}"): Figma has no value "${key}"`);
      }
      if (!enumKeys.has(name)) enumKeys.set(name, new Set());
      for (const key of keys) enumKeys.get(name).add(key);
    } else if (method === "getBoolean" && prop.type === "VARIANT") {
      entry.gaps.push(`getBoolean("${name}") on a variant property: use getEnum and list its values`);
    } else if (method === "getSlot" && prop.type !== "SLOT") {
      entry.errors.push(`getSlot("${name}"): the property is ${prop.type}`);
    } else if (method === "getInstanceSwap" && prop.type !== "INSTANCE_SWAP") {
      entry.errors.push(`getInstanceSwap("${name}"): the property is ${prop.type}`);
    }
  }
  for (const [name, keys] of enumKeys) {
    const missing = propsByName.get(name).options.filter((o) => !keys.has(o));
    if (missing.length)
      entry.gaps.push(`"${name}" values not listed: ${missing.join(", ")}`);
  }
  const declared = new Set(
    [...text.matchAll(/^\/\/ Not mapped: "([^"]+)"/gm)].map((m) => m[1]),
  );
  for (const name of declared) {
    if (!propsByName.has(name))
      entry.errors.push(`Not mapped: "${name}": Figma has no property "${name}"`);
  }
  const unread = component.props
    .map((p) => p.name)
    .filter((name) => !readProps.has(name) && !declared.has(name));
  if (unread.length)
    entry.gaps.push(`properties neither read nor declared not mapped: ${unread.join(", ")}`);

  if (!filesByComponent.has(component.id)) filesByComponent.set(component.id, []);
  filesByComponent.get(component.id).push(entry);
}

// ---- Result ---------------------------------------------------------------
const rows = inventory.components.map((component) => {
  const files = filesByComponent.get(component.id) ?? [];
  const names = [...new Set(files.map((f) => f.componentName).filter(Boolean))];
  const exported = names.filter((n) => exportsByName.has(n));
  const story = exported.map((n) => storyFor(component.level, n)).find(Boolean);
  const errors = [...new Set(files.flatMap((f) => f.errors.map((e) => `${f.file}: ${e}`)))];
  const gaps = [...new Set(files.flatMap((f) => f.gaps.map((g) => `${f.file}: ${g}`)))];
  const checks = {
    react: exported.length > 0,
    story: Boolean(story),
    cc: files.length > 0,
    props: files.length > 0 && errors.length === 0 && gaps.length === 0,
    alloy: alloyNodes.has(component.id),
  };
  return {
    id: component.id,
    name: component.name,
    level: component.level,
    exports: exported,
    story: story?.file ?? null,
    files: files.map((f) => f.file),
    checks,
    covered: Object.values(checks).every(Boolean),
    errors,
    gaps,
    minor: files.map((f) => f.minor).filter(Boolean),
  };
});

const count = (key) => rows.filter((r) => r.checks[key]).length;
const totals = {
  components: rows.length,
  covered: rows.filter((r) => r.covered).length,
  react: count("react"),
  story: count("story"),
  cc: count("cc"),
  props: count("props"),
  alloy: count("alloy"),
  errors: rows.reduce((n, r) => n + r.errors.length, 0),
  orphanFiles: orphanFiles.length,
};

if (args.has("--json")) {
  console.log(JSON.stringify({ readOn: inventory.readOn, totals, rows, orphanFiles }, null, 1));
} else {
  const mark = (ok) => (ok ? "yes" : " - ");
  if (!args.has("--errors-only")) {
    console.log(`Figma inventory read on ${inventory.readOn}\n`);
    for (const level of ["Atoms", "Molecules", "Organisms", "Templates", "Pages"]) {
      const inLevel = rows.filter((r) => r.level === level);
      console.log(
        `${level}: ${inLevel.filter((r) => r.covered).length} of ${inLevel.length} covered`,
      );
      for (const row of inLevel.filter((r) => !r.covered)) {
        const c = row.checks;
        console.log(
          `  ${row.name.padEnd(34)} ${row.id.padEnd(11)} react ${mark(c.react)} story ${mark(c.story)} cc ${mark(c.cc)} props ${mark(c.props)} alloy ${mark(c.alloy)}`,
        );
        if (args.has("--gaps")) for (const gap of row.gaps) console.log(`      ${gap}`);
      }
    }
    console.log("");
  }
  for (const row of rows) for (const error of row.errors) console.log(`ERROR ${row.name}: ${error}`);
  for (const file of orphanFiles)
    console.log(
      `ERROR ${file.file}: ${file.errors[0] ?? `node ${file.node} is not a component on the Atomic page`}`,
    );
  console.log(
    `\n${totals.covered} of ${totals.components} covered (react ${totals.react}, story ${totals.story}, code connect ${totals.cc}, props ${totals.props}, alloy ${totals.alloy}); ${totals.errors + totals.orphanFiles} errors`,
  );
}

if (args.has("--errors-only") && totals.errors + totals.orphanFiles > 0) process.exit(1);
if (args.has("--strict") && totals.covered < totals.components) process.exit(1);
