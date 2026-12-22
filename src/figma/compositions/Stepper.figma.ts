// url=<FIGMA_MOLECULES_STEPPER>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Molecules.tsx
// component=Stepper

import figma from "figma";

const instance = figma.selectedInstance;
// The position of the current step, counted from 0 as Alloy's ProgressTracker
// does. Current=Done is the result step: every step is completed and no step
// is current, which is activeIndex -1.
const current = instance.getEnum("Current", {
  "1": 0,
  "2": 1,
  "3": 2,
  "4": 3,
  "5": 4,
  "6": 5,
  Done: -1,
});
const activeIndex = current ?? -1;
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
const items: string[] = [];
shown.forEach((isShown, index) => {
  if (!isShown) return;
  const name = "Step " + (index + 1);
  const step = instance.findInstance(name);
  const label =
    step && step.type === "INSTANCE" ? step.getString("Label") : name;
  // Steps before the current one are completed, the others can be reached.
  const state =
    activeIndex === -1 || index < activeIndex ? "completed" : "unlocked";
  items.push(
    '{ state: "' + state + '", label: ' + JSON.stringify(label) + " }",
  );
});
const steps = items.join(",\n    ");

export default {
  id: "Stepper",
  imports: ['import { Stepper } from "compositions";'],
  example: figma.code`<Stepper
  steps={[
    ${steps},
  ]}
  activeIndex={${String(activeIndex)}}${compact ? "\n  compact" : ""}
/>`,
  metadata: { nestable: true },
};
