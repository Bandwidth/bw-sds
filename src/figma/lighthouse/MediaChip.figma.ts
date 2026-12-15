// url=<FIGMA_DATA_MEDIA_CHIP>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/primitives/MediaChip/MediaChip.tsx
// component=MediaChip

import figma from "figma";

const instance = figma.selectedInstance;
const rp = figma.helpers.react.renderProp;
const type = instance.getEnum("Type", { Audio: "audio", Document: "document" });

export default {
  id: "MediaChip-5025-4920",
  imports: ['import { MediaChip } from "primitives";'],
  example: figma.code`<MediaChip${rp("type", type)} alias="File alias" meta="0:42" onAction={() => {}} />`,
  metadata: { nestable: true },
};
