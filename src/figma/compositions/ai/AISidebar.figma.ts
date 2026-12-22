// url=<FIGMA_ORGANISMS_AI_SIDEBAR>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/AI/AI.tsx
// component=AISidebar

import figma from "figma";

const instance = figma.selectedInstance;
const rp = figma.helpers.react.renderProp;

// The Block slot holds the list of chats. In code each one is an
// AISidebarItem, and the open chat takes `isSelected`.
const chats = instance.getSlot("Block");

// The title, list heading and account name are text layers, not properties.
const textOf = (name: string) => {
  const layer = instance.findText(name);
  return layer && layer.type === "TEXT" ? layer.textContent : undefined;
};
const firstText = instance.findLayers((node) => node.type === "TEXT")[0];
const title =
  textOf("Flippy chats") ??
  (firstText && firstText.type === "TEXT" ? firstText.textContent : "");
const listHeading = textOf("Chats");
const accountName = textOf("flippy@figma.com");

const search = instance.findInstance("Search");
const searchPlaceholder =
  search && search.type === "INSTANCE" ? search.getString("Value") : undefined;

const avatarLayer = instance.findInstance("Avatar");
let avatar;
if (avatarLayer && avatarLayer.type === "INSTANCE") {
  avatar = avatarLayer.executeTemplate().example;
}

export default {
  id: "AISidebar",
  imports: ['import { AISidebar, AISidebarItem } from "compositions";'],
  example: figma.code`<AISidebar
      title="${title}"
      ${rp("listHeading", listHeading)}
      ${rp("searchPlaceholder", searchPlaceholder)}
      ${avatar ? figma.code`avatar={${avatar}}` : ""}
      ${rp("accountName", accountName)}
      onNewChat={() => {}}
    >
      ${chats}
    </AISidebar>`,
  metadata: { nestable: true },
};
