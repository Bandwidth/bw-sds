// url=<FIGMA_ORGANISMS_AI_CHAT_RESPONSE>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/AI/AI.tsx
// component=AIChatResponse

import figma from "figma";

const instance = figma.selectedInstance;

// No Figma properties. The reply is the one text layer and the mark is the
// one nested icon instance.
const textLayer = instance.findLayers((node) => node.type === "TEXT")[0];
const text =
  textLayer && textLayer.type === "TEXT" ? textLayer.textContent : "";
const iconLayer = instance.findLayers((node) => node.type === "INSTANCE")[0];
let icon;
if (iconLayer && iconLayer.type === "INSTANCE") {
  icon = iconLayer.executeTemplate().example;
}

export default {
  id: "AIChatResponse",
  imports: ['import { AIChatResponse } from "compositions";'],
  example: figma.code`<AIChatResponse${icon ? figma.code` icon={${icon}}` : ""}>
      ${text}
    </AIChatResponse>`,
  metadata: { nestable: true },
};
