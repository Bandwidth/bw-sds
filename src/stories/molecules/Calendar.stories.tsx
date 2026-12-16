import type { Meta, StoryObj } from "@storybook/react";
import { CalendarMonthField, CalendarYearField } from "primitives";
import { useState } from "react";

/**
 * Molecule. Month and year selects used in the `Calendar` header. Inside a
 * calendar, `CalendarSelectGroup` wires both to the visible month. Used on
 * their own, both are controlled.
 */
const meta: Meta = {
  title: "Molecules/Calendar",
  parameters: { layout: "centered" },
};
export default meta;

export const StoryCalendarSelects: StoryObj = {
  name: "Calendar Month and Year Fields",
  render: () => {
    const [month, setMonth] = useState(9);
    const [year, setYear] = useState(2025);
    return (
      <div style={{ display: "flex", gap: 8, width: 320 }}>
        <CalendarMonthField value={month} onChange={setMonth} />
        <CalendarYearField value={year} onChange={setYear} />
      </div>
    );
  },
};
