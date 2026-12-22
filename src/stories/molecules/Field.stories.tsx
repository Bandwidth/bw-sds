import type { Meta, StoryObj } from "@storybook/react";
import { ValueField } from "compositions";
import { Flex } from "layout";
import {
  AccountPath,
  LinkedIndicator,
  StatusBadge,
  TagKeyValue,
} from "primitives";

// Figma calls this molecule "Field". It is ValueField in code because the form
// primitives already export Field.
const meta: Meta<typeof ValueField> = {
  component: ValueField,
  title: "Molecules/Field",
  parameters: { layout: "centered" },
};
export default meta;
type Story = StoryObj<typeof ValueField>;

export const StoryField: Story = {
  name: "Field",
  args: { label: "Label" },
  render: (args) => (
    <ValueField {...args}>
      <StatusBadge status="active" />
    </ValueField>
  ),
};

export const StoryFieldValues: Story = {
  name: "Field (other values)",
  render: () => (
    <Flex gap="800" alignSecondary="start">
      <ValueField label="Tags">
        <TagKeyValue tagKey="customer" value="acme" />
        <TagKeyValue tagKey="region" value="us-east" />
      </ValueField>
      <ValueField label="Settings">
        <LinkedIndicator state="linked" packageName="Package name" />
      </ValueField>
      <ValueField label="Account">
        <AccountPath levels={["Acme Corp", "Acme East"]} />
      </ValueField>
    </Flex>
  ),
};
