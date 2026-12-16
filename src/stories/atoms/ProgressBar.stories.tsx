import type { Meta, StoryObj } from "@storybook/react";
import { ProgressBar } from "primitives";

const meta: Meta<typeof ProgressBar> = {
  component: ProgressBar,
  title: "Atoms/Progress Bar",
  parameters: { layout: "centered" },
};
export default meta;

export const StoryProgressBar: StoryObj<typeof ProgressBar> = {
  name: "Progress Bar",
  args: {
    "aria-label": "Provisioning",
    state: "in-progress",
    value: 60,
    status: "Provisioning messaging…",
  },
  argTypes: {
    state: {
      control: { type: "select" },
      options: ["in-progress", "complete", "failed"],
    },
    value: { control: { type: "range", min: 0, max: 100 } },
  },
  render: (args) => (
    <div style={{ width: 320 }}>
      <ProgressBar {...args} />
    </div>
  ),
};
