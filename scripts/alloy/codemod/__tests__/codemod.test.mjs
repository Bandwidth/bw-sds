// Tests for the bw-sds to Alloy codemod. Run with `npm run alloy:test`.
//
// Each folder in fixtures/ is one case:
//   input.tsx.txt     the file before
//   expected.tsx.txt  the file after (as the codemod leaves it, before Prettier)
//   by-hand.txt       the by-hand list: line, component, prop, reason
//   options.json      optional: { "applyGuesses": true }
// The fixtures end in .txt so that the type check, ESLint and Prettier leave
// them alone. They are converted with fixtures/alloy-map.cut.json, a cut of
// the real map written by ./cut-map.mjs, so the cases do not move when the map
// is imported again.
//
// After a deliberate change of behaviour, `UPDATE_FIXTURES=1 npm run alloy:test`
// rewrites expected.tsx.txt and by-hand.txt; read the diff before committing.
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import {
  linePlan,
  loadMap,
  rowPlan,
  switchKind,
  trapIndex,
} from "../../lib/rules.mjs";
import { convert } from "../engine.mjs";
import { transforms } from "../transforms/index.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const fixtures = join(here, "fixtures");
const cut = JSON.parse(
  readFileSync(join(fixtures, "alloy-map.cut.json"), "utf8"),
);
const update = Boolean(process.env.UPDATE_FIXTURES);

const listed = (byHand) =>
  byHand
    .map(({ line, component, prop, reason }) =>
      [line, component, prop || "-", reason].join("  "),
    )
    .join("\n") + "\n";

const cases = readdirSync(fixtures, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name);

for (const name of cases) {
  test(`fixture: ${name}`, () => {
    const dir = join(fixtures, name);
    const input = readFileSync(join(dir, "input.tsx.txt"), "utf8");
    const options = existsSync(join(dir, "options.json"))
      ? JSON.parse(readFileSync(join(dir, "options.json"), "utf8"))
      : {};
    const result = convert(input, "input.tsx", cut, { ...options, transforms });
    if (update) {
      writeFileSync(join(dir, "expected.tsx.txt"), result.output);
      writeFileSync(join(dir, "by-hand.txt"), listed(result.byHand));
    }
    assert.equal(
      result.output,
      readFileSync(join(dir, "expected.tsx.txt"), "utf8"),
    );
    assert.equal(
      listed(result.byHand),
      readFileSync(join(dir, "by-hand.txt"), "utf8"),
    );
  });
}

test("the cases the brief asks for are all there", () => {
  for (const name of [
    "plain-rename",
    "value-map",
    "convention-rename",
    "icon",
    "text-style",
    "transform-tabs",
    "transform-dialog",
    "transform-select-options",
    "transform-pagination",
    "transform-card",
    "by-hand",
    "mixed-imports",
    "fixed-props",
    "only-inside",
    "name-trap",
  ]) {
    assert.ok(cases.includes(name), `no fixture ${name}`);
  }
});

test("a converted file converts to itself", () => {
  for (const name of cases) {
    const once = readFileSync(join(fixtures, name, "expected.tsx.txt"), "utf8");
    const twice = convert(once, "input.tsx", cut, { transforms });
    assert.equal(
      twice.stats.elements + twice.stats.transformed + twice.stats.icons,
      0,
      name,
    );
  }
});

// ---- The rules, on lines written for the purpose ----------------------------
// The gate is the map's `codemod` field. These rows say one thing in `codemod`
// and often another in status and confidence, to show which one is read.
const row = (props, more = {}) => ({
  bwsds: { export: "Thing", import: "primitives" },
  alloy: { export: "AlloyThing", import: "@bw/alloy-react", public: true },
  match: "partial",
  confidence: "verified",
  switch: "codemod from this map",
  codemod: "apply lines",
  note: "",
  props,
  ...more,
});
const line = (bwsds, alloy, codemod, more = {}) => ({
  bwsds,
  alloy,
  status: bwsds === alloy ? "same" : "renamed",
  codemod,
  auto: false,
  confidence: "verified",
  alloy_parts: alloy
    ? [{ component: "AlloyThing", prop: alloy, check: "declared" }]
    : [],
  inherited: false,
  note: "",
  ...more,
});
const GUESS = { codemod_reason: "the pairing is a guess", confidence: "guess" };
const trapsOf = (...traps) => trapIndex({ traps });

test("the line's codemod field decides, not its status or confidence", () => {
  // Marked a guess, and the map lets it through.
  const through = line("isDisabled", "disabled", "rename", {
    confidence: "guess",
  });
  assert.equal(linePlan(row([through]), through).kind, "rename");
  // A convention name, verified, and the map holds it back.
  const held = line("onPress", "onClick", "by hand", {
    auto: true,
    codemod_reason: "the pairing is a guess",
  });
  assert.equal(linePlan(row([held]), held).reason, "guess");
  // The same name on both sides is held back as well when the map says so.
  const same = line("label", "label", "by hand", GUESS);
  assert.equal(linePlan(row([same]), same).reason, "guess");
  assert.equal(
    linePlan(row([same]), same, { applyGuesses: true }).kind,
    "keep",
  );
});

test("a guessed line waits for --apply-guesses", () => {
  const key = line("tagKey", "label", "by hand", GUESS);
  assert.equal(linePlan(row([key]), key).reason, "guess");
  const applied = linePlan(row([key]), key, { applyGuesses: true });
  assert.equal(applied.kind, "rename");
  assert.equal(applied.onGuess, true);
  // What is by hand for another reason stays by hand.
  const shape = line("items", "options", "by hand", {
    codemod_reason: "the value changes shape",
  });
  assert.equal(
    linePlan(row([shape]), shape, { applyGuesses: true }).reason,
    "different shape",
  );
});

test("the by-hand reasons of the map", () => {
  const reasons = {
    "a DOM attribute; whether Alloy's component passes it through was not read":
      "attribute",
    "the value changes shape": "different shape",
    "the target is on another Alloy component, or is several props":
      "different shape",
    "the values differ and there is no value map": "value not mapped",
    "a value needs an instruction, not a plain value": "value not mapped",
    "something new": "by hand",
  };
  for (const [codemod_reason, reason] of Object.entries(reasons)) {
    const one = line("a", "b", "by hand", { codemod_reason });
    assert.equal(linePlan(row([one]), one).reason, reason, codemod_reason);
  }
  const gone = line("align", null, "no target", { status: "bwsds only" });
  assert.equal(linePlan(row([gone]), gone).reason, "bwsds only");
});

test("a value map is applied, and its instructions are kept apart", () => {
  const size = line("size", "size", "map values", {
    status: "values differ",
    values: { small: "sm" },
    value_instructions: { large: "(use the default)" },
    note: "Alloy also has xs",
  });
  assert.deepEqual(linePlan(row([size]), size), {
    kind: "rename",
    to: "size",
    values: { small: "sm" },
    instructions: { large: "(use the default)" },
    onGuess: false,
  });
});

test("stricter than the map: one prop of the counterpart, and not children", () => {
  const elsewhere = line("direction", "Body.flexDirection", "rename", {
    alloy_parts: [
      { component: "Body", prop: "flexDirection", check: "declared" },
    ],
  });
  const two = line("variant", "color+outline", "rename", {
    alloy_parts: [
      { component: "AlloyThing", prop: "color", check: "declared" },
      { component: "AlloyThing", prop: "outline", check: "declared" },
    ],
  });
  const children = line("children", "label", "rename");
  const toChildren = line("label", "children", "rename");
  const all = row([elsewhere, two, children, toChildren]);
  assert.equal(linePlan(all, elsewhere).reason, "different shape");
  assert.equal(linePlan(all, two).reason, "different shape");
  assert.equal(linePlan(all, children).reason, "children to prop");
  assert.equal(linePlan(all, toChildren).reason, "prop to children");
});

test("rows: the codemod field decides", () => {
  assert.equal(rowPlan(row([])).kind, "switch");
  // Marked a guess, and the map lets it through.
  assert.equal(rowPlan(row([], { confidence: "guess" })).kind, "switch");
  assert.equal(rowPlan(row([], { codemod: "skip" })).reason, "marketing");
  assert.equal(
    rowPlan(row([], { codemod: "refuse" })).reason,
    "no counterpart",
  );
  const guessed = row([], {
    codemod: "by hand",
    codemod_reason: "the pairing of the two components is a guess",
  });
  assert.equal(rowPlan(guessed).reason, "guess");
  assert.deepEqual(rowPlan(guessed, { applyGuesses: true }), {
    kind: "switch",
    onGuess: true,
  });
  const structural = row([], {
    codemod: "by hand",
    codemod_reason: "structure: Alloy takes the options as data",
    structure: "Alloy takes the options as data",
    switch: "hand-written transform",
  });
  assert.deepEqual(rowPlan(structural, { applyGuesses: true }), {
    kind: "hand",
    reason: "no transform",
    note: "Alloy takes the options as data",
  });
  const transform = { name: "thing", element() {} };
  assert.equal(
    rowPlan(structural, { transforms: { Thing: transform } }).kind,
    "transform",
  );
  // A transform does not make a guessed pairing less of a guess.
  assert.equal(
    rowPlan(guessed, { transforms: { Thing: transform } }).reason,
    "guess",
  );
  const composed = row([], {
    codemod: "by hand",
    codemod_reason: "built from several Alloy components, or driven by data",
    switch: "hand-written transform",
  });
  assert.equal(rowPlan(composed).reason, "composed");
  assert.equal(
    rowPlan({ ...composed, switch: "bw-sds takes Alloy's shape first" }).reason,
    "takes Alloy's shape first",
  );
  assert.throws(
    () => rowPlan(row([], { codemod: "maybe" })),
    /Unknown codemod/,
  );
  assert.throws(
    () => linePlan(row([]), line("a", "b", "perhaps")),
    /Unknown codemod/,
  );
});

test("stricter than the map: not exported, text by hand", () => {
  const hidden = row([]);
  hidden.alloy.public = false;
  assert.equal(rowPlan(hidden).reason, "not exported");
  // Since the third map a row says so itself: "refuse" with the reason that
  // Alloy does not export it. It is listed per use, not counted as "stays".
  assert.equal(cut.exports.TemplateObjectDetails.codemod, "refuse");
  assert.deepEqual(rowPlan(cut.exports.TemplateObjectDetails), {
    kind: "hand",
    reason: "not exported",
  });
  // TextSmall is by hand in the map's row and in its text table.
  assert.equal(cut.exports.TextSmall.codemod, "by hand");
  assert.equal(rowPlan(cut.exports.TextSmall).reason, "text by hand");
  assert.equal(rowPlan(cut.exports.TextHeading).kind, "switch");
  assert.equal(rowPlan(cut.exports.Hero).reason, "marketing");
  assert.equal(rowPlan(cut.exports.Flex).reason, "no counterpart");
  assert.equal(
    rowPlan(cut.exports.Navigation, { transforms }).reason,
    "composed",
  );
});

test("a handler is renamed only where it takes no argument", () => {
  const press = cut.exports.Button.props.find(
    (prop) => prop.bwsds === "onPress",
  );
  assert.equal(press.codemod, "rename");
  assert.match(linePlan(cut.exports.Button, press).handler, /differs/);
  const run = (source) =>
    convert(
      `import { Button } from "primitives";\nexport const A = () => ${source};\n`,
      "input.tsx",
      cut,
      { transforms },
    );
  assert.match(run("<Button onPress={() => go()} />").output, /onClick=/);
  for (const held of [
    "<Button onPress={(event) => go(event)} />",
    "<Button onPress={go} />",
    "<Button onPress={props.onGo} />",
  ]) {
    const result = run(held);
    assert.match(result.output, /onPress=/);
    assert.equal(result.byHand[0].reason, "handler argument");
  }
});

test("traps: a trapped name is never written, with or without guesses", () => {
  // A row that would be renamed to the very name the trap warns about.
  const traps = trapsOf(
    {
      kind: "component",
      bwsds: "Thing",
      alloy_same_name: "AlloyThing",
      use: "OtherThing",
      why: "the Formik-bound version",
    },
    {
      kind: "prop",
      bwsds: "Thing.variant",
      alloy_same_name: "AlloyThing.variant",
      use: "background",
      why: "it means something else",
    },
    {
      kind: "prop",
      bwsds: "Thing.onOpenChange",
      alloy_same_name: null,
      use: "AlloyThing.toggle",
      why: "`toggle` takes no argument",
    },
    { kind: "pointer", where: "text.styles", why: "by role" },
  );
  for (const applyGuesses of [false, true]) {
    const plan = rowPlan(row([]), { traps, applyGuesses });
    assert.equal(plan.reason, "name trap");
    assert.match(plan.note, /OtherThing/);
    const variant = line("variant", "variant", "keep");
    const refused = linePlan(row([variant]), variant, { traps, applyGuesses });
    assert.equal(refused.reason, "name trap");
    assert.equal(refused.refuse, true);
    const handler = line("onOpenChange", "toggle", "by hand", GUESS);
    const listed = linePlan(row([handler]), handler, { traps, applyGuesses });
    assert.equal(listed.reason, "name trap");
    assert.equal(listed.refuse, false);
  }
  assert.throws(() => trapsOf({ kind: "new" }), /Unknown kind of trap/);
  // The row is fine once it points at the name the trap says to use.
  const pointed = row([]);
  pointed.alloy.export = "OtherThing";
  assert.equal(rowPlan(pointed, { traps }).kind, "switch");
});

test("a refused element is left whole, and its trap is the reason", () => {
  const source = [
    'import { Thing } from "primitives";',
    'export const a = <Thing variant="x" isDisabled />;',
    "",
  ].join("\n");
  const map = {
    exports: {
      Thing: row([
        line("variant", "variant", "keep"),
        line("isDisabled", "disabled", "rename"),
      ]),
    },
    icons: {
      bwsds_module: "icons",
      alloy: "Icon",
      alloy_import: "x",
      names: {},
    },
    traps: [
      {
        kind: "prop",
        bwsds: "Thing.variant",
        alloy_same_name: "AlloyThing.variant",
        use: "background",
        why: "it means something else",
      },
    ],
  };
  const result = convert(source, "input.tsx", map);
  assert.equal(result.output, source);
  assert.deepEqual(
    result.byHand.map(({ component, prop, reason }) => [
      component,
      prop,
      reason,
    ]),
    [["Thing", "variant", "name trap"]],
  );
  // Without the trap the same element is switched.
  const free = convert(source, "input.tsx", { ...map, traps: [] });
  assert.match(free.output, /<AlloyThing variant="x" disabled \/>/);
});

test("an unknown switch value stops the run", () => {
  assert.throws(
    () => switchKind({ switch: "somehow" }),
    /Unknown switch value/,
  );
});

// ---- The real map ---------------------------------------------------------
test("the real map: every row and line has a plan, every transform has a row", () => {
  const map = loadMap();
  const traps = trapIndex(map);
  for (const [name, mapRow] of Object.entries(map.exports)) {
    assert.equal(mapRow.bwsds.export, name);
    for (const applyGuesses of [false, true]) {
      const plan = rowPlan(mapRow, { transforms, traps, applyGuesses });
      // No row is switched onto the name a trap warns about.
      if (plan.kind === "switch") {
        assert.notEqual(
          traps.components.get(name)?.alloy_same_name,
          mapRow.alloy.export,
          name,
        );
      }
      for (const mapLine of mapRow.props)
        linePlan(mapRow, mapLine, { traps, applyGuesses });
    }
  }
  // Every trap names a row, and a prop trap names a line of it.
  for (const [name] of traps.components) assert.ok(map.exports[name], name);
  for (const [where] of traps.props) {
    const [name, prop] = where.split(".");
    assert.ok(
      map.exports[name]?.props.some((mapLine) => mapLine.bwsds === prop),
      where,
    );
  }
  assert.ok(map.icons.bwsds_module);
  for (const [name, transform] of Object.entries(transforms)) {
    assert.ok(
      map.exports[name],
      `transform for ${name}, which the map does not have`,
    );
    for (const part of transform.parts ?? []) {
      assert.ok(
        map.exports[part],
        `${name} names the part ${part}, which the map does not have`,
      );
    }
  }
  const icons = Object.entries(map.icons.names);
  assert.ok(icons.length > 0);
  for (const trap of map.icons.same_name_different_picture) {
    assert.equal(map.icons.names[trap.bwsds], trap.use_in_alloy);
    assert.notEqual(map.icons.names[trap.bwsds], trap.not_this);
  }
});
