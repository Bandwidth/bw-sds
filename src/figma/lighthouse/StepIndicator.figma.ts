// url=<FIGMA_STATUS_STEP_INDICATOR>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/primitives/StepIndicator/StepIndicator.tsx
// component=StepIndicator

import figma from "figma";

const instance = figma.selectedInstance;
const rp = figma.helpers.react.renderProp;
const label = instance.getString("Label");
const number = instance.getString("Number");
const state = instance.getEnum("State", {
  Complete: "complete",
  Current: "current",
  Upcoming: "upcoming",
});

export default {
  id: "StepIndicator-5025-4977",
  imports: ['import { StepIndicator } from "primitives";'],
  example: figma.code`<StepIndicator${rp("state", state)} number={${number}}${rp("label", label)} />`,
  metadata: { nestable: true },
};
