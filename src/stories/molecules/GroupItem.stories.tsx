import type { Meta, StoryObj } from "@storybook/react";
import { GroupItem } from "compositions";
import { PropertyField, TextLink } from "primitives";

const meta: Meta<typeof GroupItem> = {
  component: GroupItem,
  title: "Molecules/Group Item",
  parameters: { layout: "centered" },
  decorators: [(Story) => <div style={{ width: 320 }}>{Story()}</div>],
};
export default meta;

export const StoryGroupItem: StoryObj<typeof GroupItem> = {
  name: "Group Item",
  args: { title: "Item title" },
  render: (args) => (
    <GroupItem {...args} action={<TextLink href="#">Edit</TextLink>}>
      <PropertyField direction="horizontal" label="Label" value="Value" />
      <PropertyField direction="horizontal" label="Label" value="Value" />
    </GroupItem>
  ),
};
