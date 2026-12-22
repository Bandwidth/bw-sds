import type { Meta, StoryObj } from "@storybook/react";
import { CalendarSelectGroup } from "primitives";
// The select group reads the visible month from calendar state. The bare
// react-aria calendar supplies that state here without drawing a day grid, so
// the molecule can be reviewed on its own. App code uses `Calendar` instead.
import { Calendar as CalendarState } from "react-aria-components";

/**
 * Molecule. The month and year selects of a calendar header, wired to the
 * visible month of the surrounding `Calendar` or `RangeCalendar`. The two
 * fields on their own are in the other story of this group, and the whole
 * calendar is under Organisms/Calendar.
 */
const meta: Meta<typeof CalendarSelectGroup> = {
  component: CalendarSelectGroup,
  title: "Molecules/Calendar",
  parameters: { layout: "centered" },
};
export default meta;

export const StoryCalendarSelectGroup: StoryObj<typeof CalendarSelectGroup> = {
  name: "Calendar Select Group",
  render: () => (
    <CalendarState aria-label="Visible month" style={{ width: 320 }}>
      <CalendarSelectGroup />
    </CalendarState>
  ),
};
