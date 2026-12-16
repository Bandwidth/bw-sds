// url=<FIGMA_ATOMS_STEP_INDICATOR>
// source=https://github.com/figma/sds/blob/main/src/ui/primitives/StepIndicator/StepIndicator.tsx
// component=StepIndicator

import figma from "figma";

const instance = figma.selectedInstance;
const state = instance.getEnum("State", {
  Complete: "complete",
  Current: "current",
  Upcoming: "upcoming",
});
const label = instance.getString("Label");
const number = instance.getString("Number");

export default {
  id: "StepIndicator",
  imports: ['import { StepIndicator } from "primitives";'],
  example: figma.code`<StepIndicator state="${state}" number={${number}} label="${label}" />`,
  metadata: { nestable: true },
};
