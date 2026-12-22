// url=<FIGMA_PAGINATION_PAGINATION_LIST>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/primitives/Pagination/Pagination.tsx
// component=PaginationList
// Not mapped: "Slot": content slot; the snippet reads its nested instances by layer name (figma.properties.children) instead of getSlot

import figma from "figma"

const children = figma.properties.children([
  "Pagination Page",
  "Pagination Gap",
])

export default {
  id: "PaginationList",
  imports: ['import { PaginationList } from "primitives";'],
  example: figma.code`<PaginationList>${children}</PaginationList>`,
  metadata: { nestable: true },
}
