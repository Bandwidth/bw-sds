// url=<FIGMA_SECTIONS_CARD_GRID_PRICING>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Sections/CardGrids.tsx
// component=CardGridPricing
// Not mapped: "Card Grid": slot content is read through the Pricing Card instances inside it
// Not mapped: "Platform": desktop or mobile frame of the same section; CardGridPricing follows the viewport

import figma from "figma"

const navigation = figma.properties.children(["Navigation Pill List"])
const cards = figma.properties.children(["Pricing Card"])

export default {
  id: "CardGridPricing",
  imports: ['import { CardGridPricing } from "compositions";'],
  example: figma.code`<CardGridPricing navigation={${navigation}}>
      ${cards}
    </CardGridPricing>`,
  metadata: { nestable: true },
}
