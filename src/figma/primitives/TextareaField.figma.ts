// url=<FIGMA_INPUTS_TEXTAREA_FIELD>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/primitives/Textarea/Textarea.tsx
// component=TextareaField
// Not mapped: "Has Error": error text toggle; code shows errorMessage whenever the field is invalid, so the snippet follows State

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
const isInvalid = hasLabel
  ? instance.getEnum("State", {
      Default: undefined,
      Error: true,
      Disabled: undefined,
    })
  : undefined;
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
  ? ['import { TextareaField } from "primitives";']
  : ['import { Textarea } from "primitives";'];

export default {
  id: "TextareaField",
  imports,
  example: figma.code`<${hasLabel ? "TextareaField" : "Textarea"}
      ${rp("isDisabled", isDisabled)}
      ${rp("isInvalid", isInvalid)}
      ${rp("errorMessage", errorMessage)}
      ${rp("label", label)}
      ${rp("description", description)}
      ${rp("value", value)}
      ${rp("placeholder", placeholder)}
    />`,
  metadata: { nestable: true },
};
