// url=<FIGMA_AI_AI_SIDEBAR>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/AI.tsx
// component=AISidebar

import figma from "figma";

export default {
  id: "AISidebar-4317-11295",
  imports: ['import { AISidebar } from "compositions";'],
  example: figma.code`<AISidebar title="Chats" footer={<>{/* Avatar and email */}</>}>
      {/* Block slot: chat list */}
    </AISidebar>`,
  metadata: { nestable: true },
};
