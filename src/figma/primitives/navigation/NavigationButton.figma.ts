// url=<FIGMA_NAVIGATION_NAVIGATION_BUTTON>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/primitives/Navigation/Navigation.tsx
// component=NavigationButton

import figma from "figma";

const instance = figma.selectedInstance;
const rp = figma.helpers.react.renderProp;
const label = instance.getBoolean("Has Label", {
  true: instance.getString("Label"),
  false: undefined,
});
const direction = instance.getEnum("Direction", {
  Column: undefined,
  Row: "row",
});
const size = instance.getEnum("Type", {
  Small: "small",
  Medium: undefined,
});
const icon = instance.getBoolean("Has Icon", {
  true: instance.getInstanceSwap("Icon")?.executeTemplate().example,
  false: undefined,
});
const isSelected = instance.getEnum("State", {
  Active: true,
  Default: undefined,
  Hover: undefined,
});

export default {
  id: "NavigationButton",
  imports: ['import { NavigationButton } from "primitives";'],
  example: figma.code`<NavigationButton
      ${rp("icon", icon)}
      ${rp("isSelected", isSelected)}
      ${rp("direction", direction)}
      ${rp("size", size)}
    >
      ${figma.helpers.react.renderChildren(label)}
    </NavigationButton>`,
  metadata: { nestable: true },
};
