// url=<FIGMA_ATOMS_DATE_INPUT_FIELD>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/primitives/DateInput/DateInput.tsx
// component=DateInputField
// Not mapped: "Day": sample segment text; code takes a DateValue (value, defaultValue), not text
// Not mapped: "Month": sample segment text; code takes a DateValue (value, defaultValue), not text
// Not mapped: "Year": sample segment text; code takes a DateValue (value, defaultValue), not text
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
// "Has Error" shows or hides the error text. Code shows errorMessage only
// while the field is invalid, so it is written for State=Error with the text on.
const hasError = instance.getBoolean("Has Error");
const errorMessage =
  isInvalid && hasError ? instance.getString("Error") : undefined;

export default {
  id: "DateInputField",
  imports: ['import { DateInputField } from "primitives";'],
  example: figma.code`<DateInputField${label ? figma.code` label="${label}"` : ""}${description ? figma.code` description="${description}"` : ""}${isDisabled ? " isDisabled" : ""}${isInvalid ? " isInvalid" : ""}${errorMessage ? figma.code` errorMessage="${errorMessage}"` : ""} />`,
  metadata: { nestable: true },
};
