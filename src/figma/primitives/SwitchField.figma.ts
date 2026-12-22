// url=<FIGMA_INPUTS_SWITCH_FIELD>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/primitives/Switch/Switch.tsx
// component=SwitchField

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
const defaultSelected = instance.getEnum("Value Type", {
  Unchecked: undefined,
  Checked: true,
});
const isDisabled = instance.getEnum("State", {
  Default: undefined,
  Disabled: true,
});

export default {
  id: "SwitchField",
  imports: ['import { SwitchField } from "primitives";'],
  example: figma.code`<SwitchField
      ${rp("label", label)}
      ${rp("description", description)}
      ${rp("defaultSelected", defaultSelected)}
      ${rp("isDisabled", isDisabled)}
    />`,
  metadata: { nestable: true },
};
