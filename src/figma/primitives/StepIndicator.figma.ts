// url=<FIGMA_ATOMS_STEP_INDICATOR>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/primitives/StepIndicator/StepIndicator.tsx
// component=StepIndicator

import figma from "figma";

const instance = figma.selectedInstance;
const state = instance.getEnum("State", {
  Complete: "complete",
  Current: "current",
  Upcoming: "upcoming",
});
const compact = instance.getEnum("Compact", { True: true, False: false });
const hasLabel = instance.getBoolean("Has label");
const label = instance.getString("Label");
const number = instance.getString("Number");

export default {
  id: "StepIndicator",
  imports: ['import { StepIndicator } from "primitives";'],
  example: figma.code`<StepIndicator state="${state}" number={${number}} label="${label}"${compact ? " compact" : ""}${hasLabel ? "" : " hasLabel={false}"} />`,
  metadata: { nestable: true },
};
