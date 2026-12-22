// url=<FIGMA_ORGANISMS_AI_CHAT_CODE_BLOCK>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/AI/AI.tsx
// component=AIChatCodeBlock

import figma from "figma";

const instance = figma.selectedInstance;
const code = instance.getSlot("Code");

export default {
  id: "AIChatCodeBlock",
  imports: ['import { AIChatCodeBlock } from "compositions";'],
  example: figma.code`<AIChatCodeBlock>${code}</AIChatCodeBlock>`,
  metadata: { nestable: true },
};
