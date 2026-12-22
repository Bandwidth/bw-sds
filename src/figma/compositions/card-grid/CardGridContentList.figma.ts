// url=<FIGMA_SECTIONS_CARD_GRID_CONTENT_LIST>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Sections/CardGrids.tsx
// component=CardGridContentList
// Not mapped: "Cards": slot content is read through the Card instances inside it
// Not mapped: "Platform": desktop or mobile frame of the same section; CardGridContentList follows the viewport

import figma from "figma"

const heading = figma.properties.children(["Text Content Heading"])
const cards = figma.properties.children(["Card"])

export default {
  id: "CardGridContentList",
  imports: ['import { CardGridContentList } from "compositions";'],
  example: figma.code`<CardGridContentList heading={${heading}}>
      ${cards}
    </CardGridContentList>`,
  metadata: { nestable: true },
}
