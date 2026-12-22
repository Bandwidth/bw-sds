// url=<FIGMA_SECTIONS_HERO_NEWSLETTER>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Sections/Heroes.tsx
// component=Hero
// Not mapped: "Platform": desktop or mobile frame of the same section; Hero has no prop for it

import figma from "figma"

const children = figma.properties.children([
  "Text Content Title",
  "Form Newsletter",
])

export default {
  id: "Hero",
  imports: ['import { Hero } from "compositions";'],
  example: figma.code`<Hero variant="subtle">${children}</Hero>`,
  metadata: { nestable: true },
}
