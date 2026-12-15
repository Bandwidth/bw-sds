import type { Meta, StoryObj } from "@storybook/react";
import { Calendar, DateInputField, DatePickerField } from "primitives";

const meta: Meta<typeof Calendar> = {
  component: Calendar,
  title: "Molecules/Calendar",
  parameters: { layout: "centered" },
};
export default meta;

export const StoryCalendar: StoryObj<typeof Calendar> = {
  name: "Calendar",
  render: (args) => <Calendar aria-label="Date" {...args} />,
};

export const StoryDatePickerField: StoryObj<typeof DatePickerField> = {
  name: "Date Picker Field",
  args: { label: "Date", description: "Pick a start date" },
  render: (args) => <DatePickerField {...args} />,
};

export const StoryDateInputField: StoryObj<typeof DateInputField> = {
  name: "Date Input Field",
  args: { label: "Date" },
  render: (args) => <DateInputField {...args} />,
};
