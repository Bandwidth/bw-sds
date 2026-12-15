// url=<FIGMA_MOLECULES_STEPPER>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Molecules.tsx
// component=Stepper

import figma from "figma";

const instance = figma.selectedInstance;
const current = instance.getEnum("Current", {
  "1": "1",
  "2": "2",
  "3": "3",
  Done: "4",
});

export default {
  id: "Stepper-5048-8295",
  imports: ['import { Stepper } from "compositions";'],
  example: figma.code`<Stepper steps={["Step label", "Step label", "Step label"]} current={${current}} />`,
  metadata: { nestable: true },
};
