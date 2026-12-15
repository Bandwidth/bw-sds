// url=<FIGMA_CALENDAR_DATE_PICKER_FIELD>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/primitives/Calendar/Calendar.tsx
// component=DatePickerField

import figma from "figma";

const instance = figma.selectedInstance;
const rp = figma.helpers.react.renderProp;
const label = instance.getBoolean("Has Label", {
  true: instance.getString("Label"),
  false: undefined,
});
const description = instance.getBoolean("Has Description", {
  true: instance.getString("Description"),
  false: undefined,
});
const errorMessage = instance.getBoolean("Has Error", {
  true: instance.getString("Error"),
  false: undefined,
});
const isDisabled = instance.getEnum("State", { Disabled: true });
const isInvalid = instance.getEnum("State", { Error: true });

export default {
  id: "DatePickerField-4300-6892",
  imports: ['import { DatePickerField } from "primitives";'],
  example: figma.code`<DatePickerField${rp("label", label)}${rp("description", description)}${rp("errorMessage", errorMessage)}${rp("isDisabled", isDisabled)}${rp("isInvalid", isInvalid)} />`,
  metadata: { nestable: true },
};
