// url=<FIGMA_AI_AI_CHATBOT>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/AI.tsx
// component=AIChatbot

import figma from "figma";

export default {
  id: "AIChatbot-4331-7191",
  imports: [
    'import { AIChatBox, AIChatbot, AIConversation, AISidebar } from "compositions";',
  ],
  example: figma.code`<AIChatbot sidebar={<AISidebar />} chatBox={<AIChatBox />}>
      <AIConversation>{/* Messages */}</AIConversation>
    </AIChatbot>`,
};
