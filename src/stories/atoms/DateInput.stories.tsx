import type { Meta, StoryObj } from "@storybook/react";
import { DateInputField } from "primitives";

const meta: Meta<typeof DateInputField> = {
  component: DateInputField,
  title: "Atoms/Inputs",
  parameters: { layout: "centered" },
};
export default meta;

export const StoryDateInputField: StoryObj<typeof DateInputField> = {
  name: "Date Input Field",
  args: {
    label: "Start date",
    description: "Type a date, or use the arrow keys.",
    isDisabled: false,
    isInvalid: false,
    errorMessage: "Enter a valid date.",
  },
  render: (args) => <DateInputField {...args} />,
};
