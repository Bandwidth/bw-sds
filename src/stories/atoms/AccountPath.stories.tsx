import type { Meta, StoryObj } from "@storybook/react";
import { AccountPath } from "primitives";

const meta: Meta<typeof AccountPath> = {
  component: AccountPath,
  title: "Atoms/Account Path",
  parameters: { layout: "centered" },
};
export default meta;

export const StoryAccountPath: StoryObj<typeof AccountPath> = {
  name: "Account Path",
  args: { levels: ["Acme Corp", "Acme East", "Raleigh office"] },
  render: (args) => <AccountPath {...args} />,
};

export const StoryAccountPathTwoLevels: StoryObj<typeof AccountPath> = {
  name: "Account Path (two levels)",
  args: { levels: ["Acme Corp", "Acme East"] },
  render: (args) => <AccountPath {...args} />,
};
