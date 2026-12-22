// url=<FIGMA_MOLECULES_ACTION_BAR>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Molecules.tsx
// component=ActionBar

import figma from "figma";

const instance = figma.selectedInstance;
const start = instance.getSlot("Start");
const end = instance.getSlot("End");

export default {
  id: "ActionBar",
  imports: ['import { ActionBar } from "compositions";'],
  example: figma.code`<ActionBar
  start={<>${start}</>}
  end={<>${end}</>}
/>`,
  metadata: { nestable: true },
};
