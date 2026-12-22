// url=<FIGMA_MOLECULES_STEPPER>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Molecules.tsx
// component=Stepper

import figma from "figma";

const instance = figma.selectedInstance;
// Current=Done is the result step: every step is complete.
const current = instance.getEnum("Current", {
  "1": "currentStep={1}",
  "2": "currentStep={2}",
  "3": "currentStep={3}",
  "4": "currentStep={4}",
  "5": "currentStep={5}",
  "6": "currentStep={6}",
  Done: "allStepsDone",
});
const compact = instance.getEnum("Compact", { True: true, False: false });
// Steps 1 and 2 are always there; 3 to 6 follow their switches. Each label is
// the Label of the nested Step indicator.
const shown = [
  true,
  true,
  instance.getBoolean("Has step 3"),
  instance.getBoolean("Has step 4"),
  instance.getBoolean("Has step 5"),
  instance.getBoolean("Has step 6"),
];
const labels: string[] = [];
shown.forEach((isShown, index) => {
  if (!isShown) return;
  const name = "Step " + (index + 1);
  const step = instance.findInstance(name);
  labels.push(
    JSON.stringify(
      step && step.type === "INSTANCE" ? step.getString("Label") : name,
    ),
  );
});
const steps = labels.join(", ");
// On the result step the current step is the last one.
const position =
  current === "allStepsDone"
    ? "currentStep={" + labels.length + "} allStepsDone"
    : current;

export default {
  id: "Stepper",
  imports: ['import { Stepper } from "compositions";'],
  example: figma.code`<Stepper steps={[${steps}]} ${position}${compact ? " compact" : ""} />`,
  metadata: { nestable: true },
};
