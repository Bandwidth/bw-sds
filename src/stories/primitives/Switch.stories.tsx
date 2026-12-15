import type { Meta, StoryObj } from "@storybook/react";
import { SwitchField } from "primitives";

const meta: Meta<typeof SwitchField> = {
  component: SwitchField,
  title: "Atoms/Inputs",
  parameters: { layout: "centered" },
};
export default meta;

export const StorySwitchField: StoryObj<typeof SwitchField> = {
  name: "Switch Field",
  args: {
    isDisabled: false,
  },
  render: (args) => (
    <SwitchField
      {...args}
      label="Enable"
      description="Allow others to embed your event details on their own site."
    />
  ),
};
