// url=<FIGMA_TEMPLATES_TASK_FLOW>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Templates.tsx
// component=TemplateTaskFlow

import figma from "figma";

const instance = figma.selectedInstance;
// A slot shown by the name of the component that goes in it. The component is
// not rendered here: its own Code Connect file does that when it is selected,
// and rendering whole regions inside a page-sized template ran Figma's
// template runtime out of memory.
function named(prop: string, component: string, isOn: boolean = true) {
  return isOn ? "\n  " + prop + "={<" + component + " />}" : "";
}
// A nested component, found by its Code Connect id and rendered by its own
// file. Ids are used, not layer names, so a renamed layer changes nothing.
function nested(id: string) {
  const found = instance.findConnectedInstance(id);
  return found && found.type === "INSTANCE"
    ? found.executeTemplate().example
    : undefined;
}
// One prop line holding a nested snippet, or nothing when it is off.
function slotProp(name: string, snippet: unknown, isOn: boolean = true) {
  return isOn && snippet ? figma.code`\n  ${name}={${snippet}}` : "";
}

const step = instance.getEnum("Step", {
  Select: "select",
  Form: "form",
  Review: "review",
  Result: "result",
});
const hasSummary = instance.getBoolean("Has summary");
const hasStepHeading = instance.getBoolean("Has step heading");
const hasLeftNav = instance.getBoolean("Has left nav");
const content = instance.getSlot("Content");

// The summary is the Section card beside the Content slot.
const summaryCard = instance.findInstance("Section card", {
  path: ["Step body"],
});
const summary =
  summaryCard && summaryCard.type === "INSTANCE"
    ? summaryCard.executeTemplate().example
    : undefined;

// TemplateTaskFlow takes the steps and the buttons as data and renders the
// TaskActionBar itself, so they are read from the nested Task action bar and
// its Stepper instead of rendering the bar as a child.
const bar = instance.findConnectedInstance("TaskActionBar");
const names: string[] = [];
let currentStep = 1;
let hasCancel = false;
let hasBack = false;
let hasSaveDraft = false;
let hasSecondaryAction = false;
if (bar && bar.type === "INSTANCE") {
  hasCancel = bar.getBoolean("Has cancel");
  hasBack = bar.getBoolean("Has back");
  hasSaveDraft = bar.getBoolean("Has save draft");
  hasSecondaryAction = bar.getBoolean("Has secondary action");
  const stepper = bar.findInstance("Stepper");
  if (bar.getBoolean("Has stepper") && stepper.type === "INSTANCE") {
    const shown = [
      true,
      true,
      stepper.getBoolean("Has step 3"),
      stepper.getBoolean("Has step 4"),
      stepper.getBoolean("Has step 5"),
      stepper.getBoolean("Has step 6"),
    ];
    shown.forEach((isShown, index) => {
      if (!isShown) return;
      const layer = stepper.findInstance("Step " + (index + 1));
      names.push(
        JSON.stringify(
          layer.type === "INSTANCE"
            ? layer.getString("Label")
            : "Step " + (index + 1),
        ),
      );
    });
    // On the result step every step is done and the last one is current.
    currentStep =
      stepper.getEnum("Current", {
        "1": 1,
        "2": 2,
        "3": 3,
        "4": 4,
        "5": 5,
        "6": 6,
        Done: names.length,
      }) ?? 1;
  }
}
const isResult = step === "result";
const stepsProp =
  names.length > 0
    ? "\n  steps={[" +
      names.join(", ") +
      "]}\n  currentStep={" +
      currentStep +
      "}"
    : "";
const primaryLabel = isResult ? "Done" : step === "review" ? "Submit" : "Next";
const actions =
  (hasCancel && !isResult ? "\n  cancelAction={{ onPress: () => {} }}" : "") +
  (hasBack && !isResult ? "\n  backAction={{ onPress: () => {} }}" : "") +
  (hasSaveDraft ? "\n  saveDraftAction={{ onPress: () => {} }}" : "") +
  (hasSecondaryAction
    ? '\n  secondaryAction={{ label: "Secondary action", onPress: () => {} }}'
    : "") +
  '\n  primaryAction={{ label: "' +
  primaryLabel +
  '", onPress: () => {} }}';

export default {
  id: "TemplateTaskFlow",
  imports: ['import { TemplateTaskFlow } from "compositions";'],
  example: figma.code`<TemplateTaskFlow${named("topNav", "TopNav")}${named("leftNav", "LeftNav", hasLeftNav)}
  step="${step}"${stepsProp}${hasStepHeading && !isResult ? figma.code`\n  hasStepHeading` : ""}${slotProp("header", nested("PageHeader"))}${slotProp("summary", summary, hasSummary)}${actions}
>
  ${content}
</TemplateTaskFlow>`,
  metadata: { nestable: true },
};
