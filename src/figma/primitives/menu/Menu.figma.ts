// url=<FIGMA_MENU_MENU>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/primitives/Menu/Menu.tsx
// component=Menu
// Not mapped: "Slot": content slot; the snippet reads its nested instances by layer name (figma.properties.children) instead of getSlot

import figma from "figma"

const children = figma.properties.children([
  "Menu Header",
  "Menu Separator",
  "Menu Section",
  "Menu Item",
])

export default {
  id: "Menu",
  imports: ['import { Menu } from "primitives";'],
  example: figma.code`<Menu>${children}</Menu>`,
  metadata: { nestable: true },
}
