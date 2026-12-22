// url=<FIGMA_SECTIONS_PAGE_NEWSLETTER>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Sections/Pages.tsx
// component=PageNewsletter
// Not mapped: "Platform": desktop or mobile frame of the same section; PageNewsletter follows the viewport

import figma from "figma"

const heading = figma.properties.children(["Text Content Heading"])
const children = figma.properties.children(["Form Newsletter"])

export default {
  id: "PageNewsletter",
  imports: ['import { PageNewsletter } from "compositions";'],
  example: figma.code`<PageNewsletter heading={${heading}}>
      ${children}
    </PageNewsletter>`,
  metadata: { nestable: true },
}
