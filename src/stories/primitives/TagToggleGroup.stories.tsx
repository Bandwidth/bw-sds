import type { Meta, StoryObj } from "@storybook/react";
import { IconAirplay, IconCheck } from "icons";
import { Flex } from "layout";
import {
  Label,
  Tag,
  TagToggle,
  TagToggleGroup,
  TagToggleList,
} from "primitives";

const meta: Meta<typeof Tag> = {
  component: Tag,
  title: "Molecules/Tags",
  parameters: { layout: "centered" },
};
export default meta;

export const StoryTagToggleGroup: StoryObj<typeof TagToggleGroup> = {
  name: "Tag Toggle Group",
  args: {
    selectionMode: "single",
  },
  argTypes: {
    selectionMode: {
      options: ["single", "multiple", "none"],
      control: { type: "select" },
    },
  },
  render: (args) => (
    <Flex wrap alignPrimary="center">
      <TagToggleGroup defaultSelectedKeys={["default"]} {...args}>
        <Label>Hello there</Label>
        <TagToggleList>
          <TagToggle id="default" iconStart={<IconCheck />}>
            Default
          </TagToggle>
          <TagToggle iconStart={<IconAirplay />}>Hello</TagToggle>
          <TagToggle>Love</TagToggle>
          <TagToggle>This</TagToggle>
          <TagToggle>Story</TagToggle>
        </TagToggleList>
      </TagToggleGroup>
    </Flex>
  ),
};
