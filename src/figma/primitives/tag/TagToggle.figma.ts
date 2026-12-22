// url=<FIGMA_TAGS_TAG_TOGGLE>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/primitives/Tag/Tag.tsx
// component=TagToggle
// Not mapped: "State": selected look; in code the TagToggleGroup selectedKeys decides which tags are on

import figma from "figma"

const label = figma.selectedInstance.getString("Label")
const iconStart = figma.selectedInstance.getBoolean("Show Icon", {
  true: figma.selectedInstance.getInstanceSwap("Icon")?.executeTemplate()
    .example,
  false: undefined,
})

export default {
  id: "TagToggle",
  imports: ['import { TagToggle } from "primitives";'],
  example: figma.code`<TagToggle
      ${figma.helpers.react.renderProp("id", label)}
      ${figma.helpers.react.renderProp("iconStart", iconStart)}
    >
      ${label}
    </TagToggle>`,
  metadata: { nestable: true },
}
