// url=<FIGMA_DATA_PROPERTY_FIELD>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/primitives/PropertyField/PropertyField.tsx
// component=PropertyField

import figma from "figma";

const instance = figma.selectedInstance;
const rp = figma.helpers.react.renderProp;
const rc = figma.helpers.react.renderChildren;
const label = instance.getString("Label");
const value = instance.getString("Value");
const direction = instance.getEnum("Direction", { Horizontal: "horizontal" });

export default {
  id: "PropertyField-5025-4902",
  imports: ['import { PropertyField } from "primitives";'],
  example: figma.code`<PropertyField${rp("label", label)}${rp("direction", direction)}>${rc(value)}</PropertyField>`,
  metadata: { nestable: true },
};
