// url=<FIGMA_SECTIONS_HEADER>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Headers/Headers.tsx
// component=Header
// Not mapped: "Platform": desktop or mobile layout; the component switches by itself (useMediaQuery)
// Not mapped: "State": mobile menu open or closed; interaction state inside Header

import figma from "figma"

export default {
  id: "Header",
  imports: ['import { Header } from "compositions";'],
  example: figma.code`<Header />`,
}
