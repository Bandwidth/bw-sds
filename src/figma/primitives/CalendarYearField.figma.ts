// url=<FIGMA_CALENDAR_YEAR_FIELD>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/primitives/Calendar/Calendar.tsx
// component=CalendarYearField

import figma from "figma";

const instance = figma.selectedInstance;
const year = parseInt(instance.getString("Value"), 10);

export default {
  id: "CalendarYearField",
  imports: ['import { CalendarYearField } from "primitives";'],
  example: figma.code`<CalendarYearField value={${year || new Date().getFullYear()}} onChange={setYear} />`,
  metadata: { nestable: true },
};
