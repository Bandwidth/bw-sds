import type { Meta, StoryObj } from "@storybook/react";
import { Flex } from "layout";
import { StepIndicator } from "primitives";

const meta: Meta<typeof StepIndicator> = {
  component: StepIndicator,
  title: "Atoms/Step Indicator",
  parameters: { layout: "centered" },
};
export default meta;

export const StoryStepIndicator: StoryObj<typeof StepIndicator> = {
  name: "Step Indicator",
  args: { state: "current", label: "Brand details", number: 2 },
  argTypes: {
    state: {
      control: { type: "select" },
      options: ["complete", "current", "upcoming"],
    },
  },
  render: (args) => <StepIndicator {...args} />,
};

export const StoryStepIndicatorRow: StoryObj<typeof StepIndicator> = {
  name: "Step Indicator (row)",
  render: () => (
    <Flex gap="400" alignSecondary="center">
      <StepIndicator state="complete" number={1} label="Brand details" />
      <StepIndicator state="current" number={2} label="Brand details" />
      <StepIndicator state="upcoming" number={3} label="Brand details" />
    </Flex>
  ),
};
