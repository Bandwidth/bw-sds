import type { Meta, StoryObj } from "@storybook/react";
import { Radio, RadioField, RadioGroup } from "primitives";

const meta: Meta<typeof Radio> = {
  component: Radio,
  title: "Atoms/Inputs",
  parameters: { layout: "centered" },
};
export default meta;
type Story = StoryObj<typeof RadioField>;

export const StoryRadioField: Story = {
  name: "Radio Field",
  args: {},
  render: (args) => {
    return (
      <RadioGroup>
        <RadioField
          {...args}
          value="hello"
          label="This is a radio"
          description="This is a radio description"
        />
      </RadioGroup>
    );
  },
};
