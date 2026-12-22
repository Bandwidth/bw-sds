// url=<FIGMA_ORGANISMS_AI_CONVERSATION>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/AI/AI.tsx
// component=AIConversation

import figma from "figma";

const instance = figma.selectedInstance;
const content = instance.getSlot("Content");

export default {
  id: "AIConversation",
  imports: ['import { AIConversation } from "compositions";'],
  example: figma.code`<AIConversation>${content}</AIConversation>`,
  metadata: { nestable: true },
};
