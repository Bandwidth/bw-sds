import type { Meta, StoryObj } from "@storybook/react";
import { LinkedIndicator } from "primitives";

const meta: Meta<typeof LinkedIndicator> = {
  component: LinkedIndicator,
  title: "Atoms/Linked Indicator",
  parameters: { layout: "centered" },
};
export default meta;

export const StoryLinkedIndicator: StoryObj<typeof LinkedIndicator> = {
  name: "Linked Indicator",
  args: { state: "linked", packageName: "US routing VCP" },
  argTypes: {
    state: {
      control: { type: "select" },
      options: ["linked", "overridden", "none"],
    },
  },
  render: (args) => <LinkedIndicator {...args} />,
};
