// url=<FIGMA_ORGANISMS_FILTER_BAR>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Organisms.tsx
// component=FilterBar

import figma from "figma";

const instance = figma.selectedInstance;
const rp = figma.helpers.react.renderProp;
const mode = instance.getEnum("Mode", {
  Builder: "builder",
  "Quick filters": "quick",
});
const filters = instance.getSlot("Filters");
const applied = instance.getSlot("Applied filters");
// In builder mode the applied filters always show next to the Filters button.
// In quick mode they are a second row, shown when the switch is on.
const appliedVisible = instance.getBoolean("Applied filters visible");
const showApplied =
  (mode === "builder" || appliedVisible) && applied && applied.length > 0;
const appliedProp = showApplied
  ? figma.code`appliedFilters={<>${applied}</>}
      onClear={() => {}}`
  : "";
const onOpenFilters = mode === "builder" ? "onOpenFilters={() => {}}" : "";

export default {
  id: "FilterBar",
  imports: ['import { FilterBar } from "compositions";'],
  example:
    mode === "builder"
      ? figma.code`<FilterBar
      ${onOpenFilters}
      ${appliedProp}
    />`
      : figma.code`<FilterBar
      ${rp("mode", mode)}
      ${appliedProp}
    >
      ${filters}
    </FilterBar>`,
  metadata: { nestable: true },
};
