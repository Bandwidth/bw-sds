// url=<FIGMA_SECTIONS_CARD_GRID_REVIEWS>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Sections/CardGrids.tsx
// component=CardGridReviews
// Not mapped: "Platform": desktop or mobile frame of the same section; CardGridReviews follows the viewport

import figma from "figma"

const heading = figma.properties.children(["Text Heading"])
const cards = figma.properties.children(["Review Card"])

export default {
  id: "CardGridReviews",
  imports: ['import { CardGridReviews } from "compositions";'],
  example: figma.code`<CardGridReviews heading={${heading}}>
      ${cards}
    </CardGridReviews>`,
  metadata: { nestable: true },
}
