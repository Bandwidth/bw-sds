import type { Meta, StoryObj } from "@storybook/react";
import { Identifier } from "primitives";

const meta: Meta<typeof Identifier> = {
  component: Identifier,
  title: "Atoms/Identifier",
  parameters: { layout: "centered" },
};
export default meta;

export const StoryIdentifier: StoryObj<typeof Identifier> = {
  name: "Identifier",
  args: { value: "5001234" },
  render: (args) => <Identifier {...args} />,
};
