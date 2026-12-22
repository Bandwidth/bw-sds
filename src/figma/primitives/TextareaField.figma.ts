// url=<FIGMA_INPUTS_TEXTAREA_FIELD>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/primitives/Textarea/Textarea.tsx
// component=TextareaField

import figma from "figma";

const instance = figma.selectedInstance;
const hasLabel = instance.getPropertyValue("Has Label");
// "Has Error" shows or hides the error text. Code shows errorMessage only
// while the field is invalid, so it is written for State=Error with the text on.
const hasError = instance.getBoolean("Has Error");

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
      Error: hasError ? instance.getString("Error") : undefined,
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
