import type { Meta, StoryObj } from "@storybook/react";
import { TagKeyValue } from "primitives";
import { ComponentProps } from "react";

const meta: Meta<typeof TagKeyValue> = {
  component: TagKeyValue,
  title: "Atoms/Tags",
  parameters: { layout: "centered" },
};
export default meta;

export const StoryTagKeyValue: StoryObj<
  ComponentProps<typeof TagKeyValue> & { "[removable]": boolean }
> = {
  name: "Tag Key:Value",
  args: { tagKey: "customer", value: "acme", "[removable]": false },
  render: ({ "[removable]": removable, ...args }) => (
    <TagKeyValue {...args} onRemove={removable ? () => {} : undefined} />
  ),
};
