// url=<FIGMA_NAVIGATION_NAVIGATION_PILL_LIST>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/primitives/Navigation/Navigation.tsx
// component=Navigation
// Not mapped: "Link 1": shows or hides one link; the snippet emits the nested instances
// Not mapped: "Link 2": shows or hides one link; the snippet emits the nested instances
// Not mapped: "Link 3": shows or hides one link; the snippet emits the nested instances
// Not mapped: "Link 4": shows or hides one link; the snippet emits the nested instances
// Not mapped: "Link 5": shows or hides one link; the snippet emits the nested instances
// Not mapped: "Link 6": shows or hides one link; the snippet emits the nested instances
// Not mapped: "Link 7": shows or hides one link; the snippet emits the nested instances
// Not mapped: "Slot": content slot of the Row direction; the snippet reads its nested instances by layer name (figma.properties.children) instead of getSlot
// Not mapped: "Slot 2": content slot of the Column direction; the snippet reads its nested instances by layer name (figma.properties.children) instead of getSlot

import figma from "figma"

const children = figma.properties.children(["Navigation Pill"])
const direction = figma.selectedInstance.getEnum("Direction", {
  Row: "row",
  Column: "column",
})

export default {
  id: "Navigation",
  imports: ['import { Navigation } from "primitives";'],
  example: figma.code`<Navigation direction="${direction}">${children}</Navigation>`,
  metadata: { nestable: true },
}
