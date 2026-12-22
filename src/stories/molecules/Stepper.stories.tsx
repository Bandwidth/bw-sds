import type { Meta, StoryObj } from "@storybook/react";
import { Stepper, type StepperStep } from "compositions";
import { useState } from "react";

const meta: Meta<typeof Stepper> = {
  component: Stepper,
  title: "Molecules/Stepper",
  parameters: { layout: "padded" },
};
export default meta;
type Story = StoryObj<typeof Stepper>;

const names = ["Step label", "Step label", "Step label", "Step label"];
const six = ["Select", "Details", "Options", "Routing", "Review", "Result"];
// Steps before the current one are completed; -1 is the result step, where
// every step is completed and none is current.
const stepsAt = (labels: string[], activeIndex: number): StepperStep[] =>
  labels.map((label, index) => ({
    label,
    state: activeIndex === -1 || index < activeIndex ? "completed" : "unlocked",
  }));
// The full stepper fills the width; the compact one sits beside it.
const row = {
  alignItems: "center",
  display: "grid",
  gap: 24,
  gridTemplateColumns: "1fr auto",
} as const;

export const StoryStepper: Story = {
  name: "Stepper",
  args: { steps: stepsAt(names, 1), activeIndex: 1, compact: false },
  argTypes: {
    activeIndex: { control: { type: "number", min: -1, max: 5 } },
  },
};

export const StoryStepperAll: Story = {
  name: "Stepper (every position)",
  render: () => (
    <div style={{ display: "grid", gap: 16, width: "100%" }}>
      {[0, 1, 2, 3, -1].map((activeIndex) => (
        <div key={activeIndex} style={row}>
          <Stepper
            steps={stepsAt(names, activeIndex)}
            activeIndex={activeIndex}
          />
          <Stepper
            steps={stepsAt(names, activeIndex)}
            activeIndex={activeIndex}
            compact
          />
        </div>
      ))}
    </div>
  ),
};

export const StoryStepperSix: Story = {
  name: "Stepper (six steps)",
  render: () => (
    <div style={{ display: "grid", gap: 16, width: "100%" }}>
      <Stepper steps={stepsAt(six, 3)} activeIndex={3} />
      <Stepper steps={stepsAt(six, 3)} activeIndex={3} compact />
    </div>
  ),
};

/** With onStepClick each step is a button; a locked step cannot be clicked. */
export const StoryStepperClickable: Story = {
  name: "Stepper (clickable steps)",
  render: function Render() {
    const [activeIndex, setActiveIndex] = useState(1);
    const steps: StepperStep[] = [
      { label: "Select", state: "completed" },
      { label: "Details", state: "unlocked" },
      { label: "Review", state: "unlocked" },
      { label: "Result", state: "locked" },
    ];
    return (
      <div style={{ width: "100%" }}>
        <Stepper
          steps={steps}
          activeIndex={activeIndex}
          onStepClick={setActiveIndex}
        />
      </div>
    );
  },
};
