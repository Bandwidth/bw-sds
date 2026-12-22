// url=<FIGMA_SECTIONS_PAGE_ACCORDION>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Sections/Pages.tsx
// component=PageAccordion
// Not mapped: "Platform": desktop or mobile frame of the same section; PageAccordion follows the viewport

import figma from "figma"

const heading = figma.properties.children(["Text Content Heading"])
const children = figma.properties.children(["Accordion"])

export default {
  id: "PageAccordion",
  imports: ['import { PageAccordion } from "compositions";'],
  example: figma.code`<PageAccordion heading={${heading}}>
      ${children}
    </PageAccordion>`,
  metadata: { nestable: true },
}
