// url=<FIGMA_SECTIONS_FOOTER>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Footers/Footers.tsx
// component=Footer
// Not mapped: "Slot": link lists; Footer renders its own content and takes no children for it
// Not mapped: "Title": logo and social buttons; Footer renders its own content and takes no children for it
// Not mapped: "Platform": desktop or mobile layout; the component switches by itself (useMediaQuery)

import figma from "figma"

export default {
  id: "Footer",
  imports: ['import { Footer } from "compositions";'],
  example: figma.code`<Footer />`,
}
