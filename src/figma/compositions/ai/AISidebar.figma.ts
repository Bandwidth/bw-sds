// url=<FIGMA_ORGANISMS_AI_SIDEBAR>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/AI/AI.tsx
// component=AISidebar

import figma from "figma";

const instance = figma.selectedInstance;
const rp = figma.helpers.react.renderProp;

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

// The search field, by its Code Connect id: the collapsed sidebar also draws
// a search icon, and that layer is named "Search" as well.
const search = instance.findConnectedInstances(
  (node) => node.codeConnectId() === "Search",
)[0];
const searchPlaceholder =
  search && search.type === "INSTANCE" ? search.getString("Value") : undefined;

const avatarLayer = instance.findInstance("Avatar");
let avatar;
if (avatarLayer && avatarLayer.type === "INSTANCE") {
  avatar = avatarLayer.executeTemplate().example;
}

// The Block slot holds the list of chats. In code each one is an
// AISidebarItem. The slot is drawn with plain rows (a text layer each), and a
// slot of plain layers has no snippet when the sidebar sits inside another
// component, so the snippet writes one AISidebarItem per row from its text.
// A slot that holds connected components is passed through as it is.
const fixedTexts = ["Flippy chats", "Chats", "flippy@figma.com", "Value"];
const rows = instance
  .findLayers((node) => node.type === "TEXT")
  .filter((layer) => layer.type === "TEXT" && !fixedTexts.includes(layer.name))
  .map((layer) => (layer.type === "TEXT" ? layer.textContent : ""))
  .filter((text) => text && text !== title);
const inSlot = instance.findConnectedInstances((node) => {
  const id = node.codeConnectId() ?? "";
  return id !== "Search" && id !== "Avatar" && !id.startsWith("Icon");
});
const chats =
  inSlot.length > 0
    ? instance.getSlot("Block")
    : rows.length > 0
      ? rows
          .map(
            (text) =>
              "<AISidebarItem onPress={() => {}}>" + text + "</AISidebarItem>",
          )
          .join("\n      ")
      : "{/* The chats, as AISidebarItem elements */}";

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
