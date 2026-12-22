// url=<FIGMA_ATOMS_PROPERTY_FIELD>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/primitives/PropertyField/PropertyField.tsx
// component=PropertyField

import figma from "figma";

const instance = figma.selectedInstance;
const label = instance.getString("Label");
const value = instance.getString("Value");
const direction = instance.getEnum("Direction", {
  Vertical: "vertical",
  Horizontal: "horizontal",
});

export default {
  id: "PropertyField",
  imports: ['import { PropertyField } from "primitives";'],
  example: figma.code`<PropertyField label="${label}" value="${value}" direction="${direction}" />`,
  metadata: { nestable: true },
};
