// url=<FIGMA_MOLECULES_FIELD>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Molecules.tsx
// component=ValueField

import figma from "figma";

const instance = figma.selectedInstance;
const labelLayer = instance.findInstance("Label");
const label =
  labelLayer && labelLayer.type === "INSTANCE"
    ? labelLayer.getString("Text")
    : "Label";
const value = instance.getSlot("Value");

export default {
  id: "ValueField",
  imports: ['import { ValueField } from "compositions";'],
  example: figma.code`<ValueField label="${label}">${value}</ValueField>`,
  metadata: { nestable: true },
};
