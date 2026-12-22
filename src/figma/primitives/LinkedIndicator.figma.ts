// url=<FIGMA_ATOMS_LINKED_INDICATOR>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/primitives/LinkedIndicator/LinkedIndicator.tsx
// component=LinkedIndicator

import figma from "figma";

const instance = figma.selectedInstance;
const state = instance.getEnum("State", {
  Linked: "linked",
  Overridden: "overridden",
  None: "none",
});
const packageName = instance.getString("Package");

export default {
  id: "LinkedIndicator",
  imports: ['import { LinkedIndicator } from "primitives";'],
  example:
    state === "none"
      ? figma.code`<LinkedIndicator state="none" />`
      : figma.code`<LinkedIndicator state="${state}" packageName="${packageName}" />`,
  metadata: { nestable: true },
};
