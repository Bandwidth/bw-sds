import type { Meta, StoryObj } from "@storybook/react";
import { PropertyField } from "primitives";

const meta: Meta<typeof PropertyField> = {
  component: PropertyField,
  title: "Atoms/Property Field",
  parameters: { layout: "centered" },
};
export default meta;

export const StoryPropertyField: StoryObj<typeof PropertyField> = {
  name: "Property Field",
  args: {
    label: "Routing",
    value: "SIP URI: sip:acme@example.com",
    direction: "vertical",
  },
  argTypes: {
    direction: {
      control: { type: "select" },
      options: ["vertical", "horizontal"],
    },
  },
  render: (args) => (
    <dl style={{ margin: 0 }}>
      <PropertyField {...args} />
    </dl>
  ),
};
