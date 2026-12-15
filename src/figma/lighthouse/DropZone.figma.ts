// url=<FIGMA_MOLECULES_DROP_ZONE>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Molecules.tsx
// component=DropZone

import figma from "figma";

const instance = figma.selectedInstance;
const rp = figma.helpers.react.renderProp;
const type = instance.getEnum("Type", { Widget: "widget" });

export default {
  id: "DropZone-5048-8207",
  imports: ['import { DropZone } from "compositions";'],
  example: figma.code`<DropZone${rp("type", type)} onFiles={(files) => {}} />`,
  metadata: { nestable: true },
};
