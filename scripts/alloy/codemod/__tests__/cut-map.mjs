// Writes fixtures/alloy-map.cut.json: the rows of src/alloy/alloy-map.json the
// codemod tests use, copied unchanged.
//
// Usage:
//   node scripts/alloy/codemod/__tests__/cut-map.mjs
//
// The tests read the cut and not the real map, so they do not move every time
// the map is imported. Run this when a new map changes what the right answer
// is, then `UPDATE_FIXTURES=1 npm run alloy:test` and read the diff of every
// fixture. To test a new rule, add the rows it needs to the lists below.
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { loadMap } from "../../lib/rules.mjs";

const EXPORTS = `Button ButtonDanger IconButton ButtonGroup InputField
  CheckboxField StatusBadge RadioGroup Tag Country ColumnHeader
  TextTitlePage TextHeading Text TextSmall TextEmphasis TextLink
  Tabs TabList Tab TabPanel
  DialogModal Dialog DialogTitle DialogBody DialogDescription DialogTrigger
  SelectField SelectItem
  Pagination PaginationList PaginationPage PaginationNext PaginationPrevious
  PaginationGap TableFooter
  Table TableHead TableColumn TableBody TableRow
  Card Navigation NavigationPill MenuItem Menu Section Search TagKeyValue Icon
  PageHeader Header Hero Flex PropertyField TemplateObjectDetails`
  .split(/\s+/)
  .filter(Boolean);
const ICONS = [
  "IconEdit",
  "IconArrowLeft",
  "IconArrowRight",
  "IconStar",
  "IconInfo",
  "IconGithub",
];

const map = loadMap();
const pick = (from, names, what) =>
  Object.fromEntries(
    names.map((name) => {
      if (!(name in from)) throw new Error(`The map has no ${what} ${name}`);
      return [name, from[name]];
    }),
  );
const { names, alloy, alloy_prop, alloy_import, bwsds_module, rule } =
  map.icons;
const cut = {
  meta: {
    about: `A cut of src/alloy/alloy-map.json for the codemod tests: ${EXPORTS.length} exports, ${ICONS.length} icons and the traps that name them, copied unchanged from the map of ${map.meta.source.generated}. Written by scripts/alloy/codemod/__tests__/cut-map.mjs; do not edit it.`,
    source: map.meta.source,
  },
  exports: pick(map.exports, EXPORTS, "export"),
  icons: {
    bwsds_module,
    alloy,
    alloy_prop,
    alloy_import,
    rule,
    names: pick(names, ICONS, "icon"),
  },
  traps: map.traps.filter(
    (trap) =>
      trap.kind === "pointer" || EXPORTS.includes(trap.bwsds.split(".")[0]),
  ),
};
const path = join(
  dirname(fileURLToPath(import.meta.url)),
  "fixtures/alloy-map.cut.json",
);
writeFileSync(path, `${JSON.stringify(cut, null, 2)}\n`);
console.log(
  `Wrote ${path}: ${EXPORTS.length} exports, ${ICONS.length} icons, ${cut.traps.length} traps`,
);
