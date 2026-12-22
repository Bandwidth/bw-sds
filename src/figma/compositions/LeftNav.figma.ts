// url=<FIGMA_ORGANISMS_LEFT_NAV>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Shell.tsx
// component=LeftNav

import figma from "figma";

const instance = figma.selectedInstance;
const rp = figma.helpers.react.renderProp;
const app = instance.getEnum("App", {
  Provisioning: undefined,
  Admin: "admin",
  "BW Admin": "bw-admin",
});

// LeftNav takes its sections as data (`items`), so each nested Navigation
// Button is read into one item instead of being rendered as a child.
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
const itemsProp =
  buttons.length > 0
    ? figma.code`items={[${item1}${item2}${item3}${item4}${item5}${item6}${item7}${item8}
      ]}`
    : "";

export default {
  id: "LeftNav",
  imports: ['import { LeftNav } from "compositions";'],
  example: figma.code`<LeftNav
      ${rp("app", app)}
      ${itemsProp}
    />`,
  metadata: { nestable: true },
};
