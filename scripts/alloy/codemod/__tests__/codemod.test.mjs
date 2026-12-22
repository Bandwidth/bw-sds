// Tests for the bw-sds to Alloy codemod. Run with `npm run alloy:test`.
//
// Each folder in fixtures/ is one case:
//   input.tsx.txt     the file before
//   expected.tsx.txt  the file after (as the codemod leaves it, before Prettier)
//   by-hand.txt       the by-hand list: line, component, prop, reason
//   options.json      optional: { "applyGuesses": true }
// The fixtures end in .txt so that the type check, ESLint and Prettier leave
// them alone. They are converted with fixtures/alloy-map.cut.json, a cut of
// the real map, so the cases do not move when the map is imported again.
//
// After a deliberate change of behaviour, `UPDATE_FIXTURES=1 npm run alloy:test`
// rewrites expected.tsx.txt and by-hand.txt; read the diff before committing.
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { linePlan, loadMap, rowPlan, switchKind } from "../../lib/rules.mjs";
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
const row = (props) => ({
  bwsds: { export: "Thing", import: "primitives" },
  alloy: { export: "AlloyThing", import: "@bw/alloy-react", public: true },
  match: "partial",
  confidence: "verified",
  switch: "codemod from this map",
  note: "",
  props,
});
const line = (bwsds, alloy, more = {}) => ({
  bwsds,
  alloy,
  status: bwsds === alloy ? "same" : "renamed",
  auto: false,
  confidence: "verified",
  alloy_parts: alloy
    ? [{ component: "AlloyThing", prop: alloy, check: "declared" }]
    : [],
  inherited: false,
  note: "",
  ...more,
});

test("a convention line is applied even when it is a guess", () => {
  const disabled = line("isDisabled", "disabled", {
    auto: true,
    confidence: "guess",
  });
  assert.deepEqual(linePlan(row([disabled]), disabled), {
    kind: "rename",
    to: "disabled",
    values: null,
  });
});

test("a hand-written guess waits for --apply-guesses", () => {
  const key = line("tagKey", "label", { confidence: "guess" });
  assert.equal(linePlan(row([key]), key).reason, "guess");
  assert.equal(
    linePlan(row([key]), key, { applyGuesses: true }).kind,
    "rename",
  );
});

test("a hand-written rename with a note is for a person", () => {
  const step = line("currentStep", "activeIndex", {
    note: "counts from 1, Alloy from 0",
  });
  assert.equal(
    linePlan(row([step]), step, { applyGuesses: true }).reason,
    "needs a person",
  );
});

test("a value map is applied with its note", () => {
  const size = line("size", "size", {
    status: "values differ",
    values: { small: "sm" },
    note: "Alloy also has xs",
  });
  assert.deepEqual(linePlan(row([size]), size), {
    kind: "rename",
    to: "size",
    values: { small: "sm" },
    onGuess: false,
  });
});

test("props that feed one Alloy prop are not renames", () => {
  const label = line("label", "items");
  const value = line("value", "items");
  assert.equal(
    linePlan(row([label, value]), label).reason,
    "several props to one",
  );
});

test("shape changes, missing props and other components are by hand", () => {
  const gone = line("align", null, { status: "bwsds only" });
  const shape = line("variant", "color+outline", { status: "different shape" });
  const elsewhere = line("direction", "Body.flexDirection", {
    alloy_parts: [
      { component: "Body", prop: "flexDirection", check: "declared" },
    ],
  });
  const children = line("children", "label");
  const all = row([gone, shape, elsewhere, children]);
  assert.equal(linePlan(all, gone).reason, "bwsds only");
  assert.equal(linePlan(all, shape).reason, "different shape");
  assert.equal(linePlan(all, elsewhere).reason, "different shape");
  assert.equal(linePlan(all, children).reason, "children to prop");
});

test("rows: guess, not exported, text by hand, marketing", () => {
  assert.equal(rowPlan({ ...row([]), confidence: "guess" }).reason, "guess");
  assert.equal(
    rowPlan({ ...row([]), confidence: "guess" }, { applyGuesses: true }).kind,
    "switch",
  );
  const hidden = row([]);
  hidden.alloy.public = false;
  assert.equal(rowPlan(hidden).reason, "not exported");
  assert.equal(rowPlan(cut.exports.TextSmall).reason, "text by hand");
  assert.equal(rowPlan(cut.exports.TextHeading).variant, "h2");
  assert.equal(rowPlan(cut.exports.Hero).reason, "marketing");
  assert.equal(rowPlan(cut.exports.Flex).reason, "no counterpart");
  assert.equal(
    rowPlan(cut.exports.Navigation, { transforms }).reason,
    "no transform",
  );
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
  for (const [name, mapRow] of Object.entries(map.exports)) {
    assert.equal(mapRow.bwsds.export, name);
    rowPlan(mapRow, { transforms });
    if (mapRow.alloy)
      for (const mapLine of mapRow.props) linePlan(mapRow, mapLine);
  }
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
