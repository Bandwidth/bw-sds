import type { Meta, StoryObj } from "@storybook/react";
import { Checkbox, CheckboxField, CheckboxGroup } from "primitives";

const meta: Meta<typeof Checkbox> = {
  component: Checkbox,
  title: "Molecules/Inputs",
  parameters: { layout: "centered" },
};
export default meta;
type StoryGroup = StoryObj<typeof CheckboxGroup>;

export const StoryCheckboxGruop: StoryGroup = {
  name: "Checkbox Group",
  args: {},
  render: (args) => {
    return (
      <CheckboxGroup
        label="Hello"
        description="I am a description"
        {...args}
        onChange={console.log}
      >
        <CheckboxField value="one">Value one</CheckboxField>
        <CheckboxField value="two">Value two</CheckboxField>
        <CheckboxField value="three">Value three</CheckboxField>
      </CheckboxGroup>
    );
  },
};
