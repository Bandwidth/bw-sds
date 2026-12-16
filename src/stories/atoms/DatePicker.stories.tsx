import type { Meta, StoryObj } from "@storybook/react";
import { DatePickerField } from "primitives";

const meta: Meta<typeof DatePickerField> = {
  component: DatePickerField,
  title: "Atoms/Inputs",
  parameters: { layout: "centered" },
};
export default meta;

export const StoryDatePickerField: StoryObj<typeof DatePickerField> = {
  name: "Date Picker Field",
  args: {
    label: "Start date",
    description: "Type a date, or open the calendar.",
    isDisabled: false,
    isInvalid: false,
    errorMessage: "Enter a valid date.",
  },
  render: (args) => <DatePickerField {...args} />,
};
