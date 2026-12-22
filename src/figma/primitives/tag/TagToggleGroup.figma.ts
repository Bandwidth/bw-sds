// url=<FIGMA_TAGS_TAG_TOGGLE_GROUP>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/primitives/Tag/Tag.tsx
// component=TagToggleGroup
// Not mapped: "Slot": content slot; the snippet reads its nested instances by layer name (figma.properties.children) instead of getSlot

import figma from "figma"

const children = figma.properties.children(["Tag Toggle"])

export default {
  id: "TagToggleGroup",
  imports: [
    'import { Label, TagToggleGroup, TagToggleList } from "primitives";',
  ],
  example: figma.code`<TagToggleGroup>
      <Label>Label this!</Label>
      <TagToggleList>${children}</TagToggleList>
    </TagToggleGroup>`,
  metadata: { nestable: true },
}
