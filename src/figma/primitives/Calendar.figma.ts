// url=<FIGMA_CALENDAR_CALENDAR>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/primitives/Calendar/Calendar.tsx
// component=Calendar

import figma from "figma";

// The previous and next buttons, select group and day grid are part of
// Calendar itself, so no children are emitted.

export default {
  id: "Calendar",
  imports: ['import { Calendar } from "primitives";'],
  example: figma.code`<Calendar aria-label="Date" />`,
  metadata: { nestable: true },
};
