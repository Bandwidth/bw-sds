// url=<FIGMA_SECTIONS_CARD_GRID_TESTIMONIALS>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Sections/CardGrids.tsx
// component=CardGridTestimonials
// Not mapped: "Card Grid": slot content is read through the Testimonial Card instances inside it
// Not mapped: "Platform": desktop or mobile frame of the same section; CardGridTestimonials follows the viewport

import figma from "figma"

const heading = figma.properties.children(["Text Content Heading"])
const cards = figma.properties.children(["Testimonial Card"])

export default {
  id: "CardGridTestimonials",
  imports: ['import { CardGridTestimonials } from "compositions";'],
  example: figma.code`<CardGridTestimonials heading={${heading}}>
      ${cards}
    </CardGridTestimonials>`,
  metadata: { nestable: true },
}
