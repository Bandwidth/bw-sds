// url=<FIGMA_ORGANISMS_AI_CHAT_BOX>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/AI/AI.tsx
// component=AIChatBox

import figma from "figma";

const instance = figma.selectedInstance;

// The one text layer is the placeholder in State=Default and the typed
// message in State=Active. The send button is part of AIChatBox and is
// enabled when the box holds text, so neither state needs a prop of its own.
const textProp = instance.getEnum("State", {
  Default: "placeholder",
  Active: "defaultValue",
});
const textLayer = instance.findLayers((node) => node.type === "TEXT")[0];
const text =
  textLayer && textLayer.type === "TEXT" ? textLayer.textContent : "";

// The buttons on the left are the Subtle icon buttons; the Primary one is send.
const actions = instance.findConnectedInstances(
  (node) =>
    node.codeConnectId() === "IconButton" &&
    node.getPropertyValue("Variant") === "Subtle",
);
const action1 = actions[0]?.executeTemplate().example;
const action2 = actions[1]?.executeTemplate().example;
const action3 = actions[2]?.executeTemplate().example;

export default {
  id: "AIChatBox",
  imports: ['import { AIChatBox } from "compositions";'],
  example: figma.code`<AIChatBox
      ${textProp}="${text}"
      ${action1 ? figma.code`actions={<>${action1}${action2}${action3}</>}` : ""}
      onSubmit={(message) => {}}
    />`,
  metadata: { nestable: true },
};
