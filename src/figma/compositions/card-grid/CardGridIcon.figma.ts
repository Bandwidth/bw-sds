// url=<FIGMA_SECTIONS_CARD_GRID_ICON>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Sections/CardGrids.tsx
// component=CardGridIcon
// Not mapped: "Cards": slot content is read through the Card instances inside it
// Not mapped: "Platform": desktop or mobile frame of the same section; CardGridIcon follows the viewport

import figma from "figma"

const heading = figma.properties.children(["Text Content Heading"])
const cards = figma.properties.children(["Card"])

export default {
  id: "CardGridIcon",
  imports: ['import { CardGridIcon } from "compositions";'],
  example: figma.code`<CardGridIcon heading={${heading}}>
      ${cards}
    </CardGridIcon>`,
  metadata: { nestable: true },
}
