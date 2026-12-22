import type { Meta, StoryObj } from "@storybook/react";
import { TaskActionBar } from "compositions";
import { TextSmall } from "primitives";

/**
 * Organism. The bar of a task flow. It floats near the bottom of the page,
 * with the compact stepper on the left and the step's buttons on the right:
 * Cancel, Back, Save draft, a secondary action and the primary action, in
 * that order. A button shows when its action is passed. There is no Exit
 * button, and the result step has no Cancel or Back.
 */
const meta: Meta<typeof TaskActionBar> = {
  component: TaskActionBar,
  title: "Organisms/Task Action Bar",
  parameters: { layout: "padded" },
};
export default meta;

const stepNames = [
  "Select",
  "Details",
  "Options",
  "Review",
  "Confirm",
  "Result",
];

type StoryArgs = {
  hasStepper: boolean;
  stepCount: number;
  currentStep: number;
  allStepsDone: boolean;
  hasCancel: boolean;
  hasBack: boolean;
  hasSaveDraft: boolean;
  hasSecondaryAction: boolean;
};

const noop = () => {};

/**
 * The Storybook canvas shrinks a story to its content. The bar is at least
 * 500px wide where there is room, so the stories give it a full-width parent,
 * as a page does.
 */
const fullWidth = { width: "100%" };

/** One labelled example: the caption centred above the bar. */
const example = {
  display: "grid",
  gap: "var(--sds-size-space-200)",
  justifyItems: "center",
};

export const StoryTaskActionBar: StoryObj<StoryArgs> = {
  name: "Task Action Bar",
  args: {
    hasStepper: true,
    stepCount: 4,
    currentStep: 1,
    allStepsDone: false,
    hasCancel: true,
    hasBack: true,
    hasSaveDraft: false,
    hasSecondaryAction: false,
  },
  argTypes: {
    stepCount: { control: { type: "number", min: 2, max: 6, step: 1 } },
    currentStep: { control: { type: "number", min: 1, max: 6, step: 1 } },
  },
  render: (args) => (
    <div style={fullWidth}>
      <TaskActionBar
        steps={args.hasStepper ? stepNames.slice(0, args.stepCount) : []}
        currentStep={Math.min(args.currentStep, args.stepCount)}
        allStepsDone={args.allStepsDone}
        cancelAction={args.hasCancel ? { onPress: noop } : undefined}
        backAction={args.hasBack ? { onPress: noop } : undefined}
        saveDraftAction={args.hasSaveDraft ? { onPress: noop } : undefined}
        secondaryAction={
          args.hasSecondaryAction
            ? { label: "Download results", onPress: noop }
            : undefined
        }
        primaryAction={{ label: "Next", onPress: noop }}
      />
    </div>
  ),
};

const fourSteps = stepNames.slice(0, 4);

export const StoryTaskActionBarSteps: StoryObj<typeof TaskActionBar> = {
  name: "Task Action Bar (through a task)",
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--sds-size-space-600)",
        width: "100%",
      }}
    >
      <div style={example}>
        <TextSmall>First step: no Back</TextSmall>
        <TaskActionBar
          steps={fourSteps}
          currentStep={1}
          cancelAction={{ onPress: noop }}
          primaryAction={{ label: "Next", onPress: noop }}
        />
      </div>
      <div style={example}>
        <TextSmall>A middle step, with Save draft</TextSmall>
        <TaskActionBar
          steps={fourSteps}
          currentStep={2}
          cancelAction={{ onPress: noop }}
          backAction={{ onPress: noop }}
          saveDraftAction={{ onPress: noop }}
          primaryAction={{ label: "Next", onPress: noop }}
        />
      </div>
      <div style={example}>
        <TextSmall>Review: the primary action submits</TextSmall>
        <TaskActionBar
          steps={fourSteps}
          currentStep={3}
          cancelAction={{ onPress: noop }}
          backAction={{ onPress: noop }}
          primaryAction={{ label: "Submit", onPress: noop }}
        />
      </div>
      <div style={example}>
        <TextSmall>Result: every step done, no Cancel or Back</TextSmall>
        <TaskActionBar
          steps={fourSteps}
          currentStep={4}
          allStepsDone
          secondaryAction={{ label: "Download results", onPress: noop }}
          primaryAction={{ label: "Done", onPress: noop }}
        />
      </div>
      <div style={example}>
        <TextSmall>Six steps, the most the bar takes</TextSmall>
        <TaskActionBar
          steps={stepNames}
          currentStep={5}
          cancelAction={{ onPress: noop }}
          backAction={{ onPress: noop }}
          primaryAction={{ label: "Next", onPress: noop }}
        />
      </div>
      <div style={example}>
        <TextSmall>One step: no stepper</TextSmall>
        <TaskActionBar
          steps={["Details"]}
          cancelAction={{ onPress: noop }}
          primaryAction={{ label: "Submit", onPress: noop }}
        />
      </div>
    </div>
  ),
};

export const StoryTaskActionBarFloating: StoryObj<typeof TaskActionBar> = {
  name: "Task Action Bar (floating over a page)",
  parameters: { layout: "fullscreen" },
  render: () => (
    <div
      style={{
        boxSizing: "border-box",
        height: "30rem",
        overflow: "auto",
        padding: "var(--sds-size-space-600)",
        width: "100%",
      }}
    >
      <div
        style={{
          background: "var(--sds-color-background-default-secondary)",
          borderRadius: "var(--sds-size-radius-200)",
          height: "60rem",
          marginBottom: "var(--sds-size-space-600)",
          padding: "var(--sds-size-space-600)",
        }}
      >
        <TextSmall>Step content. Scroll: the bar stays in view.</TextSmall>
      </div>
      <TaskActionBar
        steps={fourSteps}
        currentStep={2}
        cancelAction={{ onPress: noop }}
        backAction={{ onPress: noop }}
        primaryAction={{ label: "Next", onPress: noop }}
      />
    </div>
  ),
};
