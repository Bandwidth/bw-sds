import { useArgs } from "@storybook/preview-api";
import type { Meta, StoryObj } from "@storybook/react";
import { Checkbox, CheckboxField } from "primitives";

const meta: Meta<typeof Checkbox> = {
  component: Checkbox,
  title: "Atoms/Inputs",
  parameters: { layout: "centered" },
};
export default meta;
type Story = StoryObj<typeof CheckboxField>;

export const StoryCheckboxField: Story = {
  name: "Checkbox Field",
  args: {
    isSelected: true,
    isIndeterminate: false,
    isDisabled: false,
  },
  render: (args) => {
    const [{ isSelected }, updateArgs] = useArgs();
    return (
      <CheckboxField
        isDisabled={args.isDisabled}
        isSelected={isSelected}
        isIndeterminate={args.isIndeterminate}
        onChange={() => updateArgs({ isSelected: !isSelected })}
        label="This is a checkbox"
        description="This is a checkbox description"
      />
    );
  },
};
