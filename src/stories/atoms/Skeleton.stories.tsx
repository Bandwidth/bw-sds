import type { Meta, StoryObj } from "@storybook/react";
import { Flex } from "layout";
import { Skeleton } from "primitives";

const meta: Meta<typeof Skeleton> = {
  component: Skeleton,
  title: "Atoms/Skeleton",
  parameters: { layout: "centered" },
};
export default meta;

export const StorySkeleton: StoryObj<typeof Skeleton> = {
  name: "Skeleton",
  args: { shape: "text-line" },
  argTypes: {
    shape: {
      control: { type: "select" },
      options: ["text-line", "block", "circle"],
    },
  },
  render: (args) => (
    <div style={{ width: 320 }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const StorySkeletonShapes: StoryObj<typeof Skeleton> = {
  name: "Skeleton (all shapes)",
  render: () => (
    <Flex direction="column" gap="300" style={{ width: 320 }}>
      <Skeleton shape="text-line" />
      <Skeleton shape="block" />
      <Skeleton shape="circle" />
    </Flex>
  ),
};
