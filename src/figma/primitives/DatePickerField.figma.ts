// url=<FIGMA_ATOMS_DATE_PICKER_FIELD>
// source=https://github.com/figma/sds/blob/main/src/ui/primitives/DatePicker/DatePicker.tsx
// component=DatePickerField

import figma from "figma";

const instance = figma.selectedInstance;
const hasLabel = instance.getBoolean("Has Label");
const hasDescription = instance.getBoolean("Has Description");
const label = hasLabel ? instance.getString("Label") : undefined;
const description = hasDescription
  ? instance.getString("Description")
  : undefined;
const isDisabled = instance.getEnum("State", { Disabled: true });
const isInvalid = instance.getEnum("State", { Error: true });
const errorMessage = isInvalid ? instance.getString("Error") : undefined;

export default {
  id: "DatePickerField",
  imports: ['import { DatePickerField } from "primitives";'],
  example: figma.code`<DatePickerField${label ? figma.code` label="${label}"` : ""}${description ? figma.code` description="${description}"` : ""}${isDisabled ? " isDisabled" : ""}${isInvalid ? " isInvalid" : ""}${errorMessage ? figma.code` errorMessage="${errorMessage}"` : ""} />`,
  metadata: { nestable: true },
};
