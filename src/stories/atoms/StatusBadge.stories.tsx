import type { Meta, StoryObj } from "@storybook/react";
import { Flex } from "layout";
import { StatusBadge } from "primitives";

const meta: Meta<typeof StatusBadge> = {
  component: StatusBadge,
  title: "Atoms/Status Badge",
  parameters: { layout: "centered" },
};
export default meta;

export const StoryStatusBadge: StoryObj<typeof StatusBadge> = {
  name: "Status Badge",
  args: { status: "active" },
  argTypes: {
    status: {
      control: { type: "select" },
      options: [
        "active",
        "ready",
        "pending",
        "provisioning",
        "failed",
        "unavailable",
      ],
    },
  },
  render: (args) => <StatusBadge {...args} />,
};

export const StoryStatusBadgeAll: StoryObj<typeof StatusBadge> = {
  name: "Status Badge (all statuses)",
  render: () => (
    <Flex gap="200" wrap>
      <StatusBadge status="active" />
      <StatusBadge status="ready" />
      <StatusBadge status="pending" />
      <StatusBadge status="provisioning" />
      <StatusBadge status="failed" />
      <StatusBadge status="unavailable" />
    </Flex>
  ),
};
