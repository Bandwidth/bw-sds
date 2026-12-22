import type { Meta, StoryObj } from "@storybook/react";
import { IconCheck } from "icons";
import { TagToggle, TagToggleGroup, TagToggleList } from "primitives";

/**
 * Atom. One toggle tag. It takes its on or off state from the surrounding
 * `TagToggleGroup` (`selectedKeys`), so it is shown here inside one. The group
 * itself is under Molecules/Tags.
 */
const meta: Meta<typeof TagToggle> = {
  component: TagToggle,
  title: "Atoms/Tags",
  parameters: { layout: "centered" },
};
export default meta;

type TagToggleStoryArgs = {
  label: string;
  state: "off" | "on";
  showIcon: boolean;
};

export const StoryTagToggle: StoryObj<TagToggleStoryArgs> = {
  name: "Tag Toggle",
  args: { label: "Label", state: "on", showIcon: true },
  argTypes: {
    state: { control: "inline-radio", options: ["off", "on"] },
    showIcon: { control: "boolean" },
  },
  render: ({ label, state, showIcon }) => (
    <TagToggleGroup
      aria-label="Tag toggle"
      selectionMode="multiple"
      selectedKeys={state === "on" ? ["tag"] : []}
    >
      <TagToggleList>
        <TagToggle id="tag" iconStart={showIcon ? <IconCheck /> : undefined}>
          {label}
        </TagToggle>
      </TagToggleList>
    </TagToggleGroup>
  ),
};

export const StoryTagToggleStates: StoryObj<typeof TagToggle> = {
  name: "Tag Toggle (all states)",
  render: () => (
    <TagToggleGroup
      aria-label="Tag toggle states"
      selectionMode="multiple"
      defaultSelectedKeys={["on", "on-icon"]}
    >
      <TagToggleList>
        <TagToggle id="off">Off</TagToggle>
        <TagToggle id="off-icon" iconStart={<IconCheck />}>
          Off with icon
        </TagToggle>
        <TagToggle id="on">On</TagToggle>
        <TagToggle id="on-icon" iconStart={<IconCheck />}>
          On with icon
        </TagToggle>
      </TagToggleList>
    </TagToggleGroup>
  ),
};
