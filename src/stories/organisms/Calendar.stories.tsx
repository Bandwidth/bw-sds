import type { Meta, StoryObj } from "@storybook/react";
import { Calendar, RangeCalendar } from "primitives";

/**
 * Organism. Composed of `IconButton` (previous and next), the
 * `CalendarSelectGroup` molecule (month and year selects), and a grid of
 * `CalendarButton` atoms.
 */
const meta: Meta<typeof Calendar> = {
  component: Calendar,
  title: "Organisms/Calendar",
  parameters: { layout: "centered" },
  args: { "aria-label": "Date", isDisabled: false },
};
export default meta;

export const StoryCalendar: StoryObj<typeof Calendar> = {
  name: "Calendar",
  render: (args) => <Calendar {...args} />,
};

export const StoryRangeCalendar: StoryObj<typeof RangeCalendar> = {
  name: "Range Calendar",
  args: { "aria-label": "Date range", isDisabled: false },
  render: (args) => <RangeCalendar {...args} />,
};
