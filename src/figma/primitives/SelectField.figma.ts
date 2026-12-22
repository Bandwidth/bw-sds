// url=<FIGMA_INPUTS_SELECT_FIELD>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/primitives/Select/Select.tsx
// component=SelectField
// Not mapped: "Has Error": error text toggle; code shows errorMessage whenever the field is invalid, so the snippet follows State
// Not mapped: "Open": shows the option list open for illustration; opening is interaction in code

import figma from "figma";

const instance = figma.selectedInstance;
const hasLabel = instance.getPropertyValue("Has Label");

const rp = figma.helpers.react.renderProp;

const isDisabled = instance.getEnum("State", {
  Default: undefined,
  Error: undefined,
  Disabled: true,
});
const value = instance.getEnum("Value Type", {
  Default: instance.getString("Value"),
  Placeholder: undefined,
});
const placeholder = instance.getEnum("Value Type", {
  Default: "I am a placeholder...",
  Placeholder: instance.getString("Value"),
});
const defaultSelectedKey = instance.getString("Value");
const isInvalid = instance.getEnum("State", {
  Default: undefined,
  Error: true,
  Disabled: undefined,
});
const errorMessage = hasLabel
  ? instance.getEnum("State", {
      Default: undefined,
      Error: instance.getString("Error"),
      Disabled: undefined,
    })
  : undefined;
const label = hasLabel ? instance.getString("Label") : undefined;
const description = hasLabel
  ? instance.getBoolean("Has Description", {
      true: instance.getString("Description"),
      false: undefined,
    })
  : undefined;

const imports = hasLabel
  ? ['import { SelectField, SelectItem } from "primitives";']
  : ['import { Select, SelectItem } from "primitives";'];

export default {
  id: "SelectField",
  imports,
  example: figma.code`<${hasLabel ? "SelectField" : "Select"}
      ${rp("defaultSelectedKey", defaultSelectedKey)}
      ${rp("isDisabled", isDisabled)}
      ${rp("isInvalid", isInvalid)}
      ${rp("errorMessage", errorMessage)}
      ${rp("label", label)}
      ${rp("description", description)}
      ${rp("value", value)}
      ${rp("placeholder", placeholder)}
    >
      <SelectItem>${defaultSelectedKey}</SelectItem>
      <SelectItem>Option 2</SelectItem>
      <SelectItem>Option 3</SelectItem>
      <SelectItem>Option 4</SelectItem>
      <SelectItem>Option 5</SelectItem>
    </${hasLabel ? "SelectField" : "Select"}>`,
  metadata: { nestable: true },
};
