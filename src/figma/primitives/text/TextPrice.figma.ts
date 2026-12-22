// url=<FIGMA_TEXT_TEXT_PRICE>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/primitives/Text/Text.tsx
// component=TextPrice

import figma from "figma"

const label = figma.selectedInstance.getBoolean("Has Label", {
  true: figma.selectedInstance.getString("Label"),
  false: undefined,
})
const size = figma.selectedInstance.getEnum("Size", {
  Large: undefined,
  Small: "small",
})
const currency = figma.selectedInstance.getString("Currency")
const price = figma.selectedInstance.getString("Price")

export default {
  id: "TextPrice",
  imports: ['import { TextPrice } from "primitives";'],
  example: figma.code`<TextPrice
      ${figma.helpers.react.renderProp("label", label)}
      ${size ? figma.code`size="${size}"` : ""}
      ${figma.helpers.react.renderProp("currency", currency)}
      ${figma.helpers.react.renderProp("price", price)}
    />`,
  metadata: { nestable: true },
}
