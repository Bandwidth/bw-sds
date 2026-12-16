// url=<FIGMA_ORGANISMS_FILTER_BAR>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Organisms.tsx
// component=FilterBar

import figma from "figma";

const instance = figma.selectedInstance;
const mode = instance.getEnum("Mode", {
  Builder: "builder",
  "Quick filters": "quick",
});

export default {
  id: "FilterBar",
  imports: ['import { FilterBar } from "compositions";'],
  example: figma.code`<FilterBar defaultMode="${mode}" />`,
  metadata: { nestable: true },
};
