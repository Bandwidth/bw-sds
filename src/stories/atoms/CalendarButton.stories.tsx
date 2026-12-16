import type { Meta, StoryObj } from "@storybook/react";
import { Calendar } from "primitives";

/**
 * Atom. A single day in a calendar grid. It reads its state from the
 * surrounding `Calendar`, so it is shown here inside one.
 *
 * - **Default**: any day in the month.
 * - **Hover**: pointer over a day.
 * - **Active**: the selected day (dark fill).
 * - **Disabled**: dates outside `minValue` and `maxValue`.
 * - **Range**: days between the start and end of a `RangeCalendar`.
 * - **Hidden**: days that fall outside the visible month.
 */
const meta: Meta<typeof Calendar> = {
  component: Calendar,
  title: "Atoms/Calendar Button",
  parameters: { layout: "centered" },
};
export default meta;

export const StoryCalendarButton: StoryObj<typeof Calendar> = {
  name: "Calendar Button",
  render: () => <Calendar aria-label="Calendar Button states" />,
};
