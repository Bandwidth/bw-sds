// url=<FIGMA_MOLECULES_APP_SUITE>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Shell.tsx
// component=AppSuite

import figma from "figma";

const instance = figma.selectedInstance;
const defaultOpen = instance.getEnum("Open", {
  False: undefined,
  True: "defaultOpen",
});

// AppSuite takes its apps as data (`items`). When the Menu content slot
// holds Navigation Buttons, each is read into one item; any other slot
// content is passed as children.
const buttons = instance.findLayers(
  (node) => node.type === "INSTANCE" && node.name === "Navigation Button",
);
function itemAt(index: number) {
  const button = buttons[index];
  if (!button || button.type !== "INSTANCE") return "";
  const label = button.getString("Label");
  const icon = button.getBoolean("Has Icon", {
    true: button.getInstanceSwap("Icon")?.executeTemplate().example,
    false: undefined,
  });
  const isSelected = button.getEnum("State", {
    Active: true,
    Default: undefined,
    Hover: undefined,
  });
  return figma.code`
        { label: "${label}"${icon ? figma.code`, icon: ${icon}` : ""}${isSelected ? ", isSelected: true" : ""} },`;
}
const item1 = itemAt(0);
const item2 = itemAt(1);
const item3 = itemAt(2);
const item4 = itemAt(3);
const item5 = itemAt(4);
const item6 = itemAt(5);
const item7 = itemAt(6);
const item8 = itemAt(7);
const hasItems = buttons.length > 0;
// The closed App suite hides its Menu content slot, and a hidden slot has no
// snippet. So the slot is read only when the menu is drawn open and holds no
// Navigation Buttons; a closed App suite whose buttons cannot be read shows
// where the apps go.
const isOpen = defaultOpen !== undefined;
const menuContent =
  !hasItems && isOpen ? instance.getSlot("Menu content") : undefined;
const itemsProp = hasItems
  ? figma.code`items={[${item1}${item2}${item3}${item4}${item5}${item6}${item7}${item8}
      ]}`
  : isOpen
    ? ""
    : "items={[/* The apps: label, icon, to, isSelected */]}";
const hasChildren = !hasItems && menuContent && menuContent.length > 0;

export default {
  id: "AppSuite",
  imports: ['import { AppSuite } from "compositions";'],
  example: hasChildren
    ? figma.code`<AppSuite ${defaultOpen}>
      ${menuContent}
    </AppSuite>`
    : figma.code`<AppSuite
      ${defaultOpen}
      ${itemsProp}
    />`,
  metadata: { nestable: true },
};
