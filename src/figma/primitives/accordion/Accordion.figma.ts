// url=<FIGMA_ACCORDION_ACCORDION>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/primitives/Accordion/Accordion.tsx
// component=Accordion
// Not mapped: "Items": content slot; the snippet reads the nested Accordion Item instances by layer name (figma.properties.children) instead of getSlot

import figma from "figma";
const children = figma.properties.children(["Accordion Item"]);

export default {
  id: "Accordion",
  imports: ['import { Accordion } from "primitives";'],
  example: figma.code`<Accordion>${children}</Accordion>`,
  metadata: { nestable: true },
};
