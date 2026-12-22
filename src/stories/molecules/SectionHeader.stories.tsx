import type { Meta, StoryObj } from "@storybook/react";
import { SectionHeader } from "compositions";
import { Button } from "primitives";

const meta: Meta<typeof SectionHeader> = {
  component: SectionHeader,
  title: "Molecules/Section Header",
  parameters: { layout: "padded" },
  decorators: [
    (Story) => <div style={{ maxWidth: 600, width: "100%" }}>{Story()}</div>,
  ],
};
export default meta;
type Story = StoryObj<typeof SectionHeader>;

export const StorySectionHeader: Story = {
  name: "Section Header",
  args: { title: "Section title" },
};

export const StorySectionHeaderFull: Story = {
  name: "Section Header (subtitle and actions)",
  args: { title: "Section title", subtitle: "Supporting text" },
  render: (args) => (
    <SectionHeader
      {...args}
      actions={
        <Button variant="neutral" size="small">
          Action
        </Button>
      }
    />
  ),
};
