// url=<FIGMA_CALENDAR_MONTH_FIELD>
// source=https://github.com/figma/sds/blob/main/src/ui/primitives/Calendar/Calendar.tsx
// component=CalendarMonthField

import figma from "figma";

const instance = figma.selectedInstance;
const hasLabel = instance.getBoolean("Has Label");
const label = hasLabel ? instance.getString("Label") : undefined;
const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const month = months.indexOf(instance.getString("Value")) + 1;

export default {
  id: "CalendarMonthField",
  imports: ['import { CalendarMonthField } from "primitives";'],
  example: figma.code`<CalendarMonthField value={${month || 1}} onChange={setMonth}${label ? figma.code` label="${label}"` : ""} />`,
  metadata: { nestable: true },
};
