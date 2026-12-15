// url=<FIGMA_ORGANISMS_FILTER_BAR>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Organisms.tsx
// component=FilterBar

import figma from "figma";

const instance = figma.selectedInstance;
const rp = figma.helpers.react.renderProp;
const appliedFilters = instance.getBoolean("Applied filters visible", {
  true: figma.helpers.react.jsxElement(
    "<>{/* Applied filters slot: removable Tags */}</>",
  ),
  false: undefined,
});

export default {
  id: "FilterBar-5099-10962",
  imports: [
    'import { FilterBar } from "compositions";',
    'import { Search } from "primitives";',
  ],
  example: figma.code`<FilterBar${rp("appliedFilters", appliedFilters)}>
      <Search aria-label="Search" placeholder="Search" />
      {/* Filters slot: FilterDropdowns */}
    </FilterBar>`,
  metadata: { nestable: true },
};
