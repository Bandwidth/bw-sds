// url=<FIGMA_MOLECULES_STATUS_REGION>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Molecules.tsx
// component=StatusRegion

import figma from "figma";

const instance = figma.selectedInstance;
const exampleOf = (layerName: string) => {
  const layer = instance.findInstance(layerName);
  return layer && layer.type === "INSTANCE"
    ? layer.executeTemplate().example
    : undefined;
};
const status = exampleOf("Status badge");
const progress = exampleOf("Progress bar");
const history = exampleOf("History");

export default {
  id: "StatusRegion",
  imports: ['import { StatusRegion } from "compositions";'],
  example: figma.code`<StatusRegion status={${status}} action={${history}}>
  ${progress}
</StatusRegion>`,
  metadata: { nestable: true },
};
