import type { Meta, StoryObj } from "@storybook/react";
import { placeholder } from "images";
import { Flex } from "layout";
import { Avatar, AvatarButton } from "primitives";
import "react";
import { ComponentProps } from "react";

const meta: Meta<typeof Avatar> = {
  component: Avatar,
  title: "Atoms/Avatars",
  parameters: { layout: "centered" },
};
export default meta;

export const StoryAvatar: StoryObj<
  Omit<ComponentProps<typeof Avatar>, "src"> & { "[image]": boolean }
> = {
  name: "Avatar",
  args: {
    "[image]": true,
  },
  render: (props) => (
    <Flex alignPrimary="center" gap="200" alignSecondary="center">
      <Avatar
        src={props["[image]"] ? placeholder : undefined}
        initials="JA"
        size="small"
      />
      <Avatar src={props["[image]"] ? placeholder : undefined} initials="JA" />
      <Avatar
        src={props["[image]"] ? placeholder : undefined}
        initials="JA"
        square
        size="large"
      />
    </Flex>
  ),
};

export const StoryAvatarButton: StoryObj<typeof AvatarButton> = {
  name: "Avatar Button",
  args: {},
  render: () => (
    <Flex alignPrimary="center" gap="200" alignSecondary="center">
      <AvatarButton square size="small" src={placeholder} />
      <AvatarButton square src={placeholder} />
      <AvatarButton size="large" src={placeholder} />
    </Flex>
  ),
};
