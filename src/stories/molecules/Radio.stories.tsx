import type { Meta, StoryObj } from "@storybook/react";
import { Radio, RadioField, RadioGroup } from "primitives";

const meta: Meta<typeof Radio> = {
  component: Radio,
  title: "Molecules/Inputs",
  parameters: { layout: "centered" },
};
export default meta;
type StoryGroup = StoryObj<typeof RadioGroup>;

export const StoryRadioGroup: StoryGroup = {
  name: "Radio Group",
  args: {},
  render: (args) => (
    <RadioGroup
      label="Hello"
      description="I am a description"
      {...args}
      onChange={console.log}
    >
      <RadioField value="one">Value one</RadioField>
      <RadioField value="two">Value two</RadioField>
      <RadioField value="three">Value three</RadioField>
    </RadioGroup>
  ),
};
