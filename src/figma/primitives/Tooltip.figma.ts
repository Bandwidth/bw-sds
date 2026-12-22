// url=<FIGMA_TOOLTIP_TOOLTIP>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/primitives/Tooltip/Tooltip.tsx
// component=Tooltip
// Not mapped: "Slot": content slot; the snippet builds the content from the Title and Body text properties instead of getSlot

import figma from "figma"

const body = figma.selectedInstance.getBoolean("Has Body", {
  true: figma.selectedInstance.getString("Body"),
  false: undefined,
})
const title = figma.selectedInstance.getString("Title")
const placement = figma.selectedInstance.getEnum("Placement", {
  Bottom: "bottom",
  Top: "top",
  Right: "right",
  Left: "left",
})

export default {
  id: "Tooltip",
  imports: ['import { TextSmall, TextStrong, Tooltip } from "primitives";'],
  example: figma.code`<Tooltip${figma.helpers.react.renderProp(
    "placement",
    placement,
  )}>
      <TextStrong>${figma.helpers.react.renderChildren(title)}</TextStrong>
      ${body ? figma.code`<TextSmall>${body}</TextSmall>` : ""}
    </Tooltip>`,
  metadata: { nestable: true },
}
