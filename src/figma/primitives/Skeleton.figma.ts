// url=<FIGMA_ATOMS_SKELETON>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/primitives/Skeleton/Skeleton.tsx
// component=Skeleton

import figma from "figma";

const instance = figma.selectedInstance;
const shape = instance.getEnum("Shape", {
  "Text line": "text-line",
  Block: "block",
  Circle: "circle",
});

export default {
  id: "Skeleton",
  imports: ['import { Skeleton } from "primitives";'],
  example: figma.code`<Skeleton shape="${shape}" />`,
  metadata: { nestable: true },
};
