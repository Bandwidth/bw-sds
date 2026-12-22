import type { Meta, StoryObj } from "@storybook/react";
import { EmptyState } from "compositions";
import { Button, TextLink } from "primitives";

const meta: Meta<typeof EmptyState> = {
  component: EmptyState,
  title: "Molecules/Empty State",
  parameters: { layout: "padded" },
};
export default meta;

export const StoryEmptyState: StoryObj<typeof EmptyState> = {
  name: "Empty State",
  args: {
    message: "No items yet",
    details: "What this collection holds, and why to add the first one.",
  },
  render: (args) => (
    <EmptyState
      {...args}
      actions={
        <>
          <Button variant="primary">Primary action</Button>
          <TextLink href="#">Learn more</TextLink>
        </>
      }
    />
  ),
};
