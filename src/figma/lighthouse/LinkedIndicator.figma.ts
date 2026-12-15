// url=<FIGMA_STATUS_LINKED_INDICATOR>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/primitives/LinkedIndicator/LinkedIndicator.tsx
// component=LinkedIndicator

import figma from "figma";

const instance = figma.selectedInstance;
const rp = figma.helpers.react.renderProp;
const packageName = instance.getString("Package");
const state = instance.getEnum("State", {
  Linked: "linked",
  Overridden: "overridden",
  None: "none",
});

export default {
  id: "LinkedIndicator-5024-4959",
  imports: ['import { LinkedIndicator } from "primitives";'],
  example: figma.code`<LinkedIndicator${rp("state", state)}${rp("packageName", packageName)} />`,
  metadata: { nestable: true },
};
