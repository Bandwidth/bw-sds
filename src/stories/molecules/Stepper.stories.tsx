import type { Meta, StoryObj } from "@storybook/react";
import { Stepper } from "compositions";

const meta: Meta<typeof Stepper> = {
  component: Stepper,
  title: "Molecules/Stepper",
  parameters: { layout: "padded" },
};
export default meta;
type Story = StoryObj<typeof Stepper>;

const steps = ["Step label", "Step label", "Step label", "Step label"];
// The full stepper fills the width; the compact one sits beside it.
const row = {
  alignItems: "center",
  display: "grid",
  gap: 24,
  gridTemplateColumns: "1fr auto",
} as const;

export const StoryStepper: Story = {
  name: "Stepper",
  args: { steps, currentStep: 2, allStepsDone: false, compact: false },
  argTypes: {
    currentStep: { control: { type: "number", min: 1, max: 6 } },
  },
};

export const StoryStepperAll: Story = {
  name: "Stepper (every position)",
  render: () => (
    <div style={{ display: "grid", gap: 16, width: "100%" }}>
      {[1, 2, 3, 4].map((currentStep) => (
        <div key={currentStep} style={row}>
          <Stepper steps={steps} currentStep={currentStep} />
          <Stepper steps={steps} currentStep={currentStep} compact />
        </div>
      ))}
      <div style={row}>
        <Stepper steps={steps} currentStep={4} allStepsDone />
        <Stepper steps={steps} currentStep={4} allStepsDone compact />
      </div>
    </div>
  ),
};

export const StoryStepperSix: Story = {
  name: "Stepper (six steps)",
  render: () => (
    <div style={{ display: "grid", gap: 16, width: "100%" }}>
      <Stepper
        steps={["Select", "Details", "Options", "Routing", "Review", "Result"]}
        currentStep={4}
      />
      <Stepper
        steps={["Select", "Details", "Options", "Routing", "Review", "Result"]}
        currentStep={4}
        compact
      />
    </div>
  ),
};
