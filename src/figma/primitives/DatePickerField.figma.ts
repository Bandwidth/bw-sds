// url=<FIGMA_ATOMS_DATE_PICKER_FIELD>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/primitives/DatePicker/DatePicker.tsx
// component=DatePickerField
// Not mapped: "Has Error": error text toggle; code shows errorMessage whenever the field is invalid, so the snippet follows State
// Not mapped: "Value": sample date text; code takes a DateValue (value, defaultValue), not text
// Not mapped: "Value Type": filled or placeholder look; code shows the placeholder segments until a value is set

import figma from "figma";

const instance = figma.selectedInstance;
const hasLabel = instance.getBoolean("Has Label");
const hasDescription = instance.getBoolean("Has Description");
const label = hasLabel ? instance.getString("Label") : undefined;
const description = hasDescription
  ? instance.getString("Description")
  : undefined;
const isDisabled = instance.getEnum("State", {
  Default: undefined,
  Error: undefined,
  Disabled: true,
});
const isInvalid = instance.getEnum("State", {
  Default: undefined,
  Error: true,
  Disabled: undefined,
});
const errorMessage = isInvalid ? instance.getString("Error") : undefined;

export default {
  id: "DatePickerField",
  imports: ['import { DatePickerField } from "primitives";'],
  example: figma.code`<DatePickerField${label ? figma.code` label="${label}"` : ""}${description ? figma.code` description="${description}"` : ""}${isDisabled ? " isDisabled" : ""}${isInvalid ? " isInvalid" : ""}${errorMessage ? figma.code` errorMessage="${errorMessage}"` : ""} />`,
  metadata: { nestable: true },
};
