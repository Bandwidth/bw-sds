# bw-sds

Bandwidth's fork of the Figma Simple Design System (SDS): a React + CSS component library, a Storybook, and Figma Code Connect mappings that tie each coded component to its Figma counterpart. The goal is for every page built with bw-sds to start from an atomic **template** that designers and developers share, so designers work on templates instead of designing each page.

For component-level rules (tokens, layout, import aliases, translation patterns, pitfalls), read [src/AGENTS.md](./src/AGENTS.md) first. This file covers the repo as a whole, the atomic structure, and Code Connect upkeep.

## Repo map

| Path | What lives there |
| --- | --- |
| `src/ui/primitives/` | Atoms and single-purpose molecules, one folder per component (`Name.tsx` + `name.css`) |
| `src/ui/compositions/` | Organisms: Header, Footer, Hero, Panel, Cards, Forms |
| `src/ui/layout/` | `Flex`, `Grid`, `Section` |
| `src/data/` | Auth, pricing and product providers and hooks used by examples |
| `src/stories/` | Storybook stories, organized by atomic level (see below) |
| `src/figma/` | Code Connect templates (`*.figma.ts`) |
| `src/examples/` | Page-level demos. The closest thing to pages today |
| `figma.config.json` | Code Connect config and the `documentUrlSubstitutions` placeholder table |
| `scripts/` | Token and icon sync from Figma |
| `.storybook/` | Storybook config. `preview.tsx` sets the sidebar order |

Commands: `npm run storybook`, `npm run storybook:build`, `npm run app:dev`, `npx figma connect publish` (also `npm run publish-to-figma`). Add `--dry-run` to validate mappings without writing to Figma.

## Atomic structure

Figma's **Atomic** page (file `SUjVLIdLVkZthMguGrGMBL`, "Simple Design System clone") is the source of truth for the hierarchy. Storybook mirrors it.

| Level | Figma section | Storybook title | Code lives in |
| --- | --- | --- | --- |
| Foundations | Foundations page | `Foundations/…` | `layout/`, `hooks/` |
| Atoms | Atoms | `Atoms/…` | `primitives/` |
| Molecules | Molecules | `Molecules/…` | `primitives/`, `compositions/` |
| Organisms | Organisms | `Organisms/…` | `compositions/`, `primitives/Calendar` |
| Templates | Templates | `Templates/…` | `compositions/Lighthouse/Templates.tsx` |
| Pages | Pages | `Pages/…` | `src/examples/` today |

Story files live in `src/stories/{foundations,atoms,molecules,organisms,templates,pages}/`. A story file has one title, so a component that spans two levels gets one file per level (for example `atoms/Avatar.stories.tsx` and `molecules/Avatar.stories.tsx`). The sidebar order is set in `.storybook/preview.tsx`.

Rules that keep the hierarchy honest:

- **Atoms** are single-purpose and take their content through props. They don't depend on page context.
- **Molecules** group atoms into one function (a labeled field, a stepper step group, pagination).
- **Organisms** are standalone sections built from molecules and atoms. They take content through props or children, and stories use placeholder content. An organism that needs context (Header reads auth) gets that context from the story decorator. Don't hard-wire app data into it.
- **Templates** define page structure from organisms only, with placeholder content and slots for what varies. No new one-off markup.
- **Pages** are a template filled with real content, and should name the template they use.

## Figma and code: the pairing

Every coded component has exactly one counterpart on the Atomic page. Keep these three things in step:

1. **The Figma component** (a component or component set on the Atomic page).
2. **The React component** in `src/ui/…`, with a story under the matching level.
3. **The Code Connect template** in `src/figma/…`, which is what shows the React snippet in Figma Dev Mode.

If a component exists in only one place, it is unfinished. The rest of this file says how to keep the three together.

### Naming

- The Figma component name, the React export, the story title and the `.figma.ts` file name should all match: Figma `Status badge` → `StatusBadge` → `Atoms/Status Badge` → `StatusBadge.figma.ts`.
- Figma variant properties become typed props with the same meaning. Figma `Status=Ready to activate` becomes `status="ready"`. List **every** variant value in the mapping.
- Figma TEXT properties become string props, BOOLEAN properties become boolean props, and INSTANCE_SWAP properties become `ReactNode` props that the template resolves with `getInstanceSwap()`.
- If a Figma property has no code equivalent, leave it out of the template. Don't invent a prop name.

### Code Connect files

- Templates are **parserless**: `*.figma.ts` using `figma.code` template strings. Never write `.figma.tsx` or `figma.connect()`.
- Put each file next to its siblings: `src/figma/primitives/` for atoms and molecules, `src/figma/compositions/` for organisms and above.
- The first lines are comments the CLI reads:
  ```ts
  // url=<FIGMA_ATOMS_STATUS_BADGE>
  // source=https://github.com/figma/sds/blob/main/src/ui/primitives/StatusBadge/StatusBadge.tsx
  // component=StatusBadge
  ```
- `url=` uses a placeholder. Add the placeholder to `documentUrlSubstitutions` in `figma.config.json`, pointing at the **component set** node (not a variant). Placeholder names follow `FIGMA_<AREA>_<NAME>` in upper snake case.
- The file key in those URLs is the Figma file you publish to. Changing files means changing the key in every URL. Node ids stay the same in a duplicated file as long as components weren't detached or recreated.
- Resolve nested components with `findInstance()` / `getInstanceSwap()` and `executeTemplate()`. Never hard-code child content in a template.
- Set `metadata: { nestable: true }` unless the component should show as a pill in its parent.

### When you add or change a component

1. Build or update the Figma component first, or confirm the one on the Atomic page. Note its node id.
2. Read its properties with the Figma MCP (`get_context_for_code_connect`) so the code props match.
3. Build the React component and its CSS using SDS tokens only (see [src/AGENTS.md](./src/AGENTS.md)). Export it from the parent `index.ts` (`src/ui/primitives/index.ts` or `src/ui/compositions/index.ts`).
4. Add a story at the right level, with controls for the Figma variants.
5. Add the placeholder to `figma.config.json`, then the `*.figma.ts` file.
6. Validate and publish:
   ```
   npx figma connect publish --dry-run   # all files must report valid
   npx figma connect publish             # writes to Figma. Needs FIGMA_ACCESS_TOKEN in .env
   ```
7. Typecheck, lint and build Storybook:
   ```
   npx tsc --noEmit -p .
   npx eslint src --ext ts,tsx
   npm run storybook:build
   ```
8. Add an entry to the Memory section below.

When a Figma component is renamed, moved, detached or deleted, update the placeholder, the template and the story in the same change. Mappings that point at a missing node fail at publish time.

### Checks and tools

Three scripts keep the pairing honest. None needs a Figma access token.

- **Coverage** (`npm run coverage`, add `-- --gaps` for the detail). Checks every component in `src/figma/inventory.json` (a snapshot of the Atomic page) for five things: a React export, a story at its Figma level, a `.figma.ts` whose placeholder resolves to its node, property reads that match Figma, and a row in `src/alloy/alloy-map.json`. `npm run check:figma` fails on broken things only (a read of a property or value Figma does not have, a missing export or placeholder) and then runs `figma connect parse` on every file; it runs on pull requests.
- **Refreshing the snapshot.** Run `scripts/figma/inventory.js` with the Figma MCP `use_figma` tool (read-only), save each returned chunk as text, then `node scripts/coverage/import-inventory.mjs <date> <chunk files>`.
- **Exact values from Figma** (`scripts/figma/spec-dump.js`, also through `use_figma`, read-only). Prints layout, spacing and colour variables, text styles and nested instances for the nodes listed in `TARGETS`. Build from this, not from a screenshot: `get_design_context` returns the Code Connect snippet instead of measurements for any node that already has a mapping.
- **Story render check** (`scripts/story-shots/shoot.cjs`). Opens every story of a built Storybook in headless Chromium, saves a PNG per story and fails if a story throws or renders nothing. Compare the PNG by eye with `get_screenshot` of the Figma node. Playwright is not a dependency of this repo; run it in the Playwright Docker image:
  ```
  docker run --rm --user "$(id -u):$(id -g)" -e NODE_PATH=/tools/node_modules \
    -v "$PWD":"$PWD":ro -w "$PWD" -v <storybook build>:"$PWD"/dist:ro \
    -v <volume with `npm i playwright@1.56.1`>:/tools -v <output dir>:/shots \
    mcr.microsoft.com/playwright:v1.56.1-noble \
    node scripts/story-shots/shoot.cjs --dir dist/storybook --out /shots --filter molecules-
  ```
- **Alloy map** (`npm run alloy:map -- <path to alignment-alloy-map.json>`). Brings research.alignment's bw-sds to Alloy map into `src/alloy/alloy-map.json`, reduced to what the repo reads; never edit that file by hand, and run `npm run alloy:doc` and `npm run coverage` after it.
- **Alloy mapping document** (`npm run alloy:doc`). Writes `ALLOY-MAPPING.md` from the map: how each component and prop switches to Alloy, the name traps, the gaps and the by-hand cases.
- **Alloy codemod** (`npm run alloy:codemod -- <files, folders or globs>`, add `--write` to change the files, `--apply-guesses` to also apply what the map marks as a guess). Switches imports, element names, props and values from bw-sds to Alloy by `src/alloy/alloy-map.json` and nothing else; what it cannot do safely stays as written and is printed as a by-hand list (file:line, component, prop, why, how). It is a dry run without `--write`. The structural rewrites (Tabs, Dialog, Card, Select options, Pagination) are in `scripts/alloy/codemod/transforms/`, one file each.
- **Alloy codemod tests** (`npm run alloy:test`). Node's test runner over `scripts/alloy/codemod/__tests__/fixtures`: each case is an input file, the expected output and the expected by-hand list. `UPDATE_FIXTURES=1 npm run alloy:test` rewrites the expected files after a deliberate change; read the diff.

Two rules the coverage check enforces on every `.figma.ts`:

- **List every variant value** in each `getEnum`, including the ones that emit nothing: write `Medium: undefined`, do not leave the key out. An unlisted value and a forgotten one look the same.
- **Account for every Figma property.** A property with no code equivalent gets a comment line under the header, with the reason: `// Not mapped: "Show annotations": design-review aid, no prop in code`.

### Current coverage

Mapped: the original SDS set plus Fieldset, List Box and Table, the atoms added for the Lighthouse work (Status badge, Country, Tag key:value, Linked indicator, Property field, Media chip, Account path, Skeleton, Progress bar, Step indicator, Identifier, Date Input Field), and the Calendar group (Calendar Button, Date Picker Field, Calendar Month Field, Calendar Year Field, Calendar Select Group, Calendar).

Also mapped: Column header (`ColumnHeader`, used by `DataTableColumn` in the Data table, with the optional extra column passed as `width={120}`).

Not yet built as separate components with stories, so not mappable: the template molecules (page header, section header, action bar, empty state, stepper, bulk action bar, table footer, drop zone, list row, table row, filter dropdown, Form Address), organisms (Suite nav, App nav, Object header, Filter bar, Section card, Overlay panel, Data table, Dashboard widget, AI chat set), all Templates, and the Pages. Don't create a mapping for a component that has no code. Build the code first.

## Working with the Figma MCP

- Call `create_session` with the file key before any other Figma file tool.
- `get_metadata` with no node id lists pages. The Atomic page is `5009:110`. It's large, so write the output to a file and query it instead of reading it whole.
- `get_context_for_code_connect` returns a component's property definitions. Use it before writing a template.
- Read-only work is the default. Anything that writes to Figma (`publish`, `use_figma`) needs the user's go-ahead.

## Conventions

- Use SDS tokens (`--sds-*`) and the layout components. No hard-coded colors, spacing or custom layout CSS.
- Import through the aliases (`primitives`, `compositions`, `layout`, `icons`, `images`, `hooks`, `data`, `utils`).
- Keep status and meaning out of color alone. Pair color with an icon or text.
- Respect `prefers-reduced-motion` for any animation.
- Don't run Prettier across `src/figma/`. It rewrites the semicolon style of existing templates. Format only the files you touched.
- Known baseline errors that are not from recent work: `Tag.figma.ts` (unused `onRemove`), `Button.tsx` (event handler types), `Hello.stories.tsx` (`{}` type). Don't fix them as a side effect of other changes.

## Memory

Keep this section current. After each set of changes, replace **Latest** with a summary of what just changed and move the previous summary into **History** as one or two lines. Record what changed, what is left, and anything the next person would trip over.

### Latest (2026-12-16, templates)

- **Templates built:** Object Collection and Object Details (`src/ui/compositions/Lighthouse/Templates.tsx`), with stories under `Templates/` and Code Connect in `src/figma/compositions/template/`. Both are checked against the Figma clone (file `SUjVLIdLVkZthMguGrGMBL`, nodes `5041:6552` and `5026:16779`); the `State` and `Property 1` variant names match.
- **Top nav and left nav are undecided.** `AppShell` reserves them as empty slots (`topNav`, `leftNav`, dashed outlines). Fill them once the nav is decided.
- **Object Details has `showRegions`**, which outlines and numbers the five regions (object header, status region, focused views, main column, right rail).
- **Reused from the earlier branch `claude/project-thread-j8x0ce`:** the molecules and organisms the two templates need, in `Lighthouse/Molecules.tsx` and `Lighthouse/Organisms.tsx` (PageHeader, SectionHeader, ValueField, BulkActionBar, TableFooter, StatusRegion, EmptyState, GroupItem, ListRow, FilterDropdown, SectionCard, ObjectHeader, FilterBar, DataTable). These have **no stories or Code Connect yet** (that is UX-731 and the organisms work), so they are unfinished by the rule above.
- **Not done:** the Figma Collection template has a "way to switch views" placeholder that isn't in code. Details has a `Loading` variant that isn't mapped. Dashboard, Task flow, Overlays, Library and Catalog are not built. `npx figma connect publish --dry-run` could not validate here (api.figma.com is blocked in the cloud session), so run it on the Mac before publishing.

### Earlier (2026-12-16, atoms)

- **Storybook reorganized** to the atomic hierarchy. Stories moved from `primitives/` and `compositions/` into `atoms/`, `molecules/`, `organisms/` and `foundations/`. Five files that spanned two levels were split (Avatar, Tag, Checkbox, Radio, Cards). Sidebar order is set in `.storybook/preview.tsx`.
- **Organism stories added** for Header, Footer, Hero, Panel and Card Grid. Card Grid is a pattern built in the story from `Section`, `Flex` and `Card`. There is no `CardGrid` component.
- **Code Connect moved to the clone file** `SUjVLIdLVkZthMguGrGMBL`. All URLs in `figma.config.json` use the new key. Fieldset, List Box and Table were mapped.
- **Atoms built, with stories and Code Connect:** StatusBadge, Country, TagKeyValue, LinkedIndicator, PropertyField, MediaChip, AccountPath, Skeleton, ProgressBar, StepIndicator, Identifier, DateInputField.
- **Calendar group built, with stories and Code Connect:** CalendarButton, DatePickerField, CalendarMonthField, CalendarYearField, CalendarSelectGroup, Calendar, plus a `RangeCalendar` with no Figma counterpart. Checked in a browser. Fixed a stray visible hidden-input bug in the date fields.
- **Not published.** Dry-run publish reports all files valid, but the real `npx figma connect publish` has not been run for the new mappings.
- **Next:** template molecules (UX-731), then the missing organisms, then the Templates (Object Collection, Object Details, Dashboard, Task flow, Overlays, Library, Catalog) and the Phone number details page.
- **Watch for:** `.env-rename` is deleted in the working tree, and `.env` is gitignored. Nothing from this work is committed. `@internationalized/date` is only a transitive dependency, so don't import it directly without adding it to `package.json`.

### History

- 2026-12-16: Atoms and Calendar group built and mapped (summarized above).
