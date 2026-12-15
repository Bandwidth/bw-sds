// url=<FIGMA_AI_AI_CONVERSATION>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/AI.tsx
// component=AIConversation

import figma from "figma";

export default {
  id: "AIConversation-4317-10976",
  imports: ['import { AIConversation } from "compositions";'],
  example: figma.code`<AIConversation>
      {/* Content slot: AIChatUserMessage, AIChatResponse, AIChatCodeBlock */}
    </AIConversation>`,
  metadata: { nestable: true },
};
