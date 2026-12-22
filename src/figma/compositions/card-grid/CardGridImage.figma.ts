// url=<FIGMA_SECTIONS_CARD_GRID_IMAGE>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Sections/CardGrids.tsx
// component=CardGridImage
// Not mapped: "Slot": slot content is read through the Card instances inside it
// Not mapped: "Platform": desktop or mobile frame of the same section; CardGridImage follows the viewport

import figma from "figma"

const heading = figma.properties.children(["Text Content Heading"])
const cards = figma.properties.children(["Card"])

export default {
  id: "CardGridImage",
  imports: ['import { CardGridImage } from "compositions";'],
  example: figma.code`<CardGridImage heading={${heading}}>
      ${cards}
    </CardGridImage>`,
  metadata: { nestable: true },
}
