import type { Meta, StoryObj } from "@storybook/react";
import { placeholder } from "images";
import { Avatar, AvatarBlock, AvatarButton, AvatarGroup } from "primitives";
import "react";

const meta: Meta<typeof Avatar> = {
  component: Avatar,
  title: "Molecules/Avatars",
  parameters: { layout: "centered" },
};
export default meta;

export const StoryAvatarBlock: StoryObj<typeof AvatarBlock> = {
  name: "Avatar Block",
  args: {},
  render: () => (
    <AvatarBlock title="Full Name" description="@fullname420">
      <AvatarButton square size="large" src={placeholder} />
    </AvatarBlock>
  ),
};

export const StoryAvatarGroup: StoryObj<typeof AvatarGroup> = {
  name: "Avatar Group",
  args: {
    spacing: "200",
    max: 3,
  },
  argTypes: {
    spacing: {
      options: [
        "100",
        "200",
        "300",
        "negative-100",
        "negative-200",
        "negative-300",
      ],
      control: {
        type: "select",
      },
    },
  },
  render: (args) => (
    <AvatarGroup {...args}>
      <Avatar initials="JA" />
      <Avatar src={placeholder} />
      <Avatar initials="LO" />
      <Avatar src={placeholder} />
      <Avatar initials="WM" />
      <Avatar src={placeholder} />
    </AvatarGroup>
  ),
};
