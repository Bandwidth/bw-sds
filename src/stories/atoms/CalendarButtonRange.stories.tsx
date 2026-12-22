import type { Meta, StoryObj } from "@storybook/react";
import { CalendarButton, RangeCalendar } from "primitives";

/**
 * Atom. `CalendarButton` is the day cell that `Calendar` and `RangeCalendar`
 * draw for each date. It cannot stand outside a calendar grid, so this story
 * shows it in a `RangeCalendar`: pick a start and an end day to see the
 * Active and Range states. The other story of this group shows the cells of
 * a single-date `Calendar`.
 */
const meta: Meta<typeof CalendarButton> = {
  component: CalendarButton,
  title: "Atoms/Calendar Button",
  parameters: { layout: "centered" },
};
export default meta;

export const StoryCalendarButtonRange: StoryObj<typeof CalendarButton> = {
  name: "Calendar Button (range)",
  render: () => <RangeCalendar aria-label="Calendar Button range states" />,
};
