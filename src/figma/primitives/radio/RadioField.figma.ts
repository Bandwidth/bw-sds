// url=<FIGMA_INPUTS_RADIO_FIELD>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/primitives/Radio/Radio.tsx
// component=RadioField
// Not mapped: "Value Type": checked look; in code the RadioGroup value decides which radio is selected

import figma from "figma";

const instance = figma.selectedInstance;
const rp = figma.helpers.react.renderProp;

const label = instance.getString("Label");
const description = instance.getBoolean("Has Description", {
  true: instance.getString("Description"),
  false: undefined,
});
const isDisabled = instance.getEnum("State", {
  Default: undefined,
  Disabled: true,
});

export default {
  id: "RadioField",
  imports: ['import { RadioField } from "primitives";'],
  example: figma.code`<RadioField
      value="Initial value"
      ${rp("label", label)}
      ${rp("description", description)}
      ${rp("isDisabled", isDisabled)}
    />`,
  metadata: { nestable: true },
};
