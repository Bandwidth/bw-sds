// url=<FIGMA_ORGANISMS_AI_CHATBOT>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/AI/AI.tsx
// component=AIChatbot

import figma from "figma";

const instance = figma.selectedInstance;
const device = instance.getEnum("Device", {
  Desktop: "desktop",
  Mobile: "mobile",
});

const sidebarLayer = instance.findInstance("AI Sidebar");
let sidebar;
if (sidebarLayer && sidebarLayer.type === "INSTANCE") {
  sidebar = sidebarLayer.executeTemplate().example;
}
const chatBoxLayer = instance.findInstance("AI Chat Box");
let chatBox;
if (chatBoxLayer && chatBoxLayer.type === "INSTANCE") {
  chatBox = chatBoxLayer.executeTemplate().example;
}
const conversationLayer = instance.findInstance("AI -> Conversation");
let conversation;
if (conversationLayer && conversationLayer.type === "INSTANCE") {
  conversation = conversationLayer.executeTemplate().example;
}

export default {
  id: "AIChatbot",
  imports: ['import { AIChatbot } from "compositions";'],
  example: figma.code`<AIChatbot
      device="${device}"
      ${sidebar ? figma.code`sidebar={${sidebar}}` : ""}
      ${chatBox ? figma.code`chatBox={${chatBox}}` : ""}
    >
      ${conversation}
    </AIChatbot>`,
  metadata: { nestable: true },
};
