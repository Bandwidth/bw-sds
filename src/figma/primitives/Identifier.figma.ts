// url=<FIGMA_ATOMS_IDENTIFIER>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/primitives/Identifier/Identifier.tsx
// component=Identifier

import figma from "figma";

const instance = figma.selectedInstance;
const textCode = instance.findInstance("Text Code");
let value = "";
if (textCode && textCode.type === "INSTANCE") {
  value = textCode.getString("Text");
}

export default {
  id: "Identifier",
  imports: ['import { Identifier } from "primitives";'],
  example: figma.code`<Identifier value="${value}" />`,
  metadata: { nestable: true },
};
