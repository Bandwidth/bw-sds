// url=<FIGMA_CARDS_CARD_SLOT>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Cards/Cards.tsx
// component=Card

import figma from "figma"

const children = figma.selectedInstance.getSlot("Slot")

export default {
  id: "Card",
  imports: ['import { Card } from "compositions";'],
  example: figma.code`<Card variant="stroke" padding="600">${children}</Card>`,
  metadata: { nestable: true },
}
