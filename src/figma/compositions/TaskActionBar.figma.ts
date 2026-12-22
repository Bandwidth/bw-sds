// url=<FIGMA_ORGANISMS_TASK_ACTION_BAR>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/TaskActionBar.tsx
// component=TaskActionBar

import figma from "figma";

const instance = figma.selectedInstance;
const rp = figma.helpers.react.renderProp;
const hasStepper = instance.getBoolean("Has stepper");
const hasCancel = instance.getBoolean("Has cancel");
const hasBack = instance.getBoolean("Has back");
const hasSaveDraft = instance.getBoolean("Has save draft");
const hasSecondaryAction = instance.getBoolean("Has secondary action");

// TaskActionBar takes the steps as data (`steps`, `currentStep`,
// `allStepsDone`) and renders the compact Stepper itself, so they are read
// from the nested Stepper instead of rendering it as a child.
const stepper = instance.findInstance("Stepper");
let currentStep;
let allStepsDone;
let stepCount = 0;
if (hasStepper && stepper.type === "INSTANCE") {
  currentStep = stepper.getEnum("Current", {
    1: 1,
    2: 2,
    3: 3,
    4: 4,
    5: 5,
    6: 6,
    Done: undefined,
  });
  allStepsDone = stepper.getEnum("Current", {
    1: undefined,
    2: undefined,
    3: undefined,
    4: undefined,
    5: undefined,
    6: undefined,
    Done: true,
  });
  stepCount = 2;
  if (stepper.getBoolean("Has step 3")) stepCount = 3;
  if (stepCount === 3 && stepper.getBoolean("Has step 4")) stepCount = 4;
  if (stepCount === 4 && stepper.getBoolean("Has step 5")) stepCount = 5;
  if (stepCount === 5 && stepper.getBoolean("Has step 6")) stepCount = 6;
}
function stepAt(position: number) {
  if (position > stepCount || stepper.type !== "INSTANCE") return "";
  const step = stepper.findInstance("Step " + position);
  if (step.type !== "INSTANCE") return "";
  return figma.code`"${step.getString("Label")}", `;
}
const step1 = stepAt(1);
const step2 = stepAt(2);
const step3 = stepAt(3);
const step4 = stepAt(4);
const step5 = stepAt(5);
const step6 = stepAt(6);
const stepsProp =
  stepCount > 0
    ? figma.code`steps={[${step1}${step2}${step3}${step4}${step5}${step6}]}`
    : "";
// On the result step the Stepper's Current is "Done": every step is done and
// the current step is the last one.
const currentStepValue = allStepsDone ? stepCount : currentStep;

// Each button is a nested Button. Its label goes into the action object.
function actionProp(name: string, layerName: string, isShown: boolean) {
  if (!isShown) return "";
  const button = instance.findInstance(layerName);
  if (button.type !== "INSTANCE") return "";
  return figma.code`${name}={{ label: "${button.getString("Label")}", onPress: () => {} }}`;
}
const cancelAction = actionProp("cancelAction", "Cancel", hasCancel);
const backAction = actionProp("backAction", "Back", hasBack);
const saveDraftAction = actionProp("saveDraftAction", "Save draft", hasSaveDraft);
const secondaryAction = actionProp(
  "secondaryAction",
  "Secondary action",
  hasSecondaryAction,
);
const primaryAction = actionProp("primaryAction", "Primary action", true);

export default {
  id: "TaskActionBar",
  imports: ['import { TaskActionBar } from "compositions";'],
  example: figma.code`<TaskActionBar
      ${stepsProp}
      ${rp("currentStep", stepCount > 0 ? currentStepValue : undefined)}
      ${rp("allStepsDone", allStepsDone)}
      ${cancelAction}
      ${backAction}
      ${saveDraftAction}
      ${secondaryAction}
      ${primaryAction}
    />`,
  metadata: { nestable: true },
};
