// url=<FIGMA_SECTIONS_PAGE_PRODUCT_RESULTS>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Sections/Pages.tsx
// component=PageProductResults
// Not mapped: "Slot": slot content is read through the filter instances inside it
// Not mapped: "Card Grid": slot content is read through the Product Info Card instances inside it
// Not mapped: "Platform": desktop or mobile frame of the same section; PageProductResults follows the viewport

import figma from "figma"

const filterMenu = figma.properties.children([
  "Text",
  "Tag",
  "Checkbox Group",
  "Slider Field",
])
const search = figma.properties.children(["Search"])
const tags = figma.properties.children(["Tag Toggle Group"])
const cards = figma.properties.children(["Product Info Card"])

export default {
  id: "PageProductResults",
  imports: ['import { PageProductResults } from "compositions";'],
  example: figma.code`<PageProductResults
      filterMenu={
        <>
          ${filterMenu}
        </>
      }
      search={${search}}
      tags={${tags}}
    >
      ${cards}
    </PageProductResults>`,
  metadata: { nestable: true },
}
