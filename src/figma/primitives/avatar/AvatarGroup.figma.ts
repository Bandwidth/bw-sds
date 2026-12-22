// url=<FIGMA_AVATARS_AVATAR_GROUP>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/primitives/Avatar/Avatar.tsx
// component=AvatarGroup
// Not mapped: "Show Overflow": overflow counter; code shows it by itself when there are more avatars than max
// Not mapped: "Number": overflow count text; code computes it from the number of avatars and max
// Not mapped: "Avatars": content slot of the Overlap variant; the snippet reads the nested Avatar instances by layer name (figma.properties.children) instead of getSlot
// Not mapped: "Avatars2": content slot of the Spaced variant; the snippet reads the nested Avatar instances by layer name (figma.properties.children) instead of getSlot

import figma from "figma"

const instance = figma.selectedInstance
const spacing = instance.getEnum("Spacing", {
  Overlap: "negative-200",
  Spaced: "100",
})
const children = figma.properties.children(["Avatar"])

export default {
  id: "AvatarGroup",
  imports: ['import { AvatarGroup } from "primitives";'],
  example: figma.code`<AvatarGroup
      ${spacing ? figma.code`spacing="${spacing}"` : ""}
      max={3}
    >
      ${children}
    </AvatarGroup>`,
  metadata: { nestable: true },
}
