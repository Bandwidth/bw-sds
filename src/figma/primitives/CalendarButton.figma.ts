// url=<FIGMA_CALENDAR_CALENDAR_BUTTON>
// source=https://github.com/figma/sds/blob/main/src/ui/primitives/Calendar/Calendar.tsx
// component=CalendarButton

import figma from "figma";

// The Figma "State" and "Number" properties are driven by the surrounding
// calendar (selected, disabled, range, outside month), not by CalendarButton
// props, so only the day itself is emitted.

export default {
  id: "CalendarButton",
  imports: ['import { CalendarButton } from "primitives";'],
  example: figma.code`<CalendarButton date={date} />`,
  metadata: { nestable: true },
};
