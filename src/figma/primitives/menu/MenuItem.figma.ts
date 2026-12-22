// url=<FIGMA_MENU_MENU_ITEM>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/primitives/Menu/Menu.tsx
// component=MenuItem

import figma from "figma"

const icon = figma.selectedInstance.getBoolean("Has Icon", {
  true: figma.selectedInstance.getInstanceSwap("Icon")?.executeTemplate()
    .example,
  false: undefined,
})
const description = figma.selectedInstance.getBoolean("Has Description", {
  true: figma.selectedInstance.getString("Description"),
  false: undefined,
})
const isDisabled = figma.selectedInstance.getEnum("State", {
  Default: undefined,
  Hover: undefined,
  Disabled: true,
})
const shortcut = figma.selectedInstance.getBoolean("Has Shortcut", {
  true: figma.properties.children(["Menu Shortcut"]),
  false: undefined,
})
const label = figma.selectedInstance.getString("Label")

export default {
  id: "MenuItem",
  imports: [
    'import { MenuDescription, MenuItem, MenuLabel } from "primitives";',
  ],
  example: figma.code`<MenuItem${figma.helpers.react.renderProp("isDisabled", isDisabled)}>
      ${figma.helpers.react.renderChildren(icon)}
      <MenuLabel>${label}</MenuLabel>
      ${figma.helpers.react.renderChildren(shortcut)}
      ${description ? figma.code`<MenuDescription>${description}</MenuDescription>` : ""}
    </MenuItem>`,
  metadata: { nestable: true },
}
