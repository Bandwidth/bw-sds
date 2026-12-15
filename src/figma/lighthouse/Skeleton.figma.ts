// url=<FIGMA_STATUS_SKELETON>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/primitives/Skeleton/Skeleton.tsx
// component=Skeleton

import figma from "figma";

const instance = figma.selectedInstance;
const rp = figma.helpers.react.renderProp;
const shape = instance.getEnum("Shape", {
  "Text line": "text",
  Block: "block",
  Circle: "circle",
});

export default {
  id: "Skeleton-5025-4944",
  imports: ['import { Skeleton } from "primitives";'],
  example: figma.code`<Skeleton${rp("shape", shape)} />`,
  metadata: { nestable: true },
};
