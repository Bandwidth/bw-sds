// url=<FIGMA_CALENDAR_SELECT_GROUP>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/primitives/Calendar/Calendar.tsx
// component=CalendarSelectGroup

import figma from "figma";

// Renders inside a Calendar and drives its visible month and year.

export default {
  id: "CalendarSelectGroup",
  imports: ['import { CalendarSelectGroup } from "primitives";'],
  example: figma.code`<CalendarSelectGroup />`,
  metadata: { nestable: true },
};
