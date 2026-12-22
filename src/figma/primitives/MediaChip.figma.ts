// url=<FIGMA_ATOMS_MEDIA_CHIP>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/primitives/MediaChip/MediaChip.tsx
// component=MediaChip

import figma from "figma";

const instance = figma.selectedInstance;
const type = instance.getEnum("Type", {
  Audio: "audio",
  Document: "document",
});
const aliasLayer = instance.findText("Alias");
const metaLayer = instance.findText("Meta");
const alias = aliasLayer.type === "TEXT" ? aliasLayer.textContent : "alias";
const meta = metaLayer.type === "TEXT" ? metaLayer.textContent : "";

export default {
  id: "MediaChip",
  imports: ['import { MediaChip } from "primitives";'],
  example: figma.code`<MediaChip type="${type}" alias="${alias}" meta="${meta}" />`,
  metadata: { nestable: true },
};
