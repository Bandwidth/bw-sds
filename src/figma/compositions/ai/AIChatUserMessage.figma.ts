// url=<FIGMA_ORGANISMS_AI_CHAT_USER_MESSAGE>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/AI/AI.tsx
// component=AIChatUserMessage

import figma from "figma";

const instance = figma.selectedInstance;

// No Figma properties. The message is the component's one text layer.
const textLayer = instance.findLayers((node) => node.type === "TEXT")[0];
const text =
  textLayer && textLayer.type === "TEXT" ? textLayer.textContent : "";

export default {
  id: "AIChatUserMessage",
  imports: ['import { AIChatUserMessage } from "compositions";'],
  example: figma.code`<AIChatUserMessage>${text}</AIChatUserMessage>`,
  metadata: { nestable: true },
};
