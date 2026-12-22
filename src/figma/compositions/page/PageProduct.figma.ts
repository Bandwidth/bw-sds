// url=<FIGMA_SECTIONS_PAGE_PRODUCT>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Sections/Pages.tsx
// component=PageProduct
// Not mapped: "Column": slot content is read through the instances inside it
// Not mapped: "Platform": desktop or mobile frame of the same section; PageProduct follows the viewport

import figma from "figma"

const imageAction = figma.properties.children(["Icon Button"])
const textHeading = figma.properties.children(["Text Heading"])
const tagAndPrice = figma.properties.children(["Tag", "Text Price"])
const text = figma.properties.children(["Text"])
const fields = figma.properties.children(["Select Field"])
const button = figma.properties.children(["Button"])
const accordion = figma.properties.children(["Accordion"])

export default {
  id: "PageProduct",
  imports: [
    'import { PageProduct } from "compositions";',
    'import { placeholder } from "images";',
    'import { Flex } from "layout";',
    'import { Image } from "primitives";',
  ],
  example: figma.code`<PageProduct
      image={
        <Image
          src={placeholder}
          alt="Always use image alt"
          aspectRatio="4-3"
          size="fill"
          variant="default"
        />
      }
      imageAction={${imageAction}}
    >
      <Flex direction="column" gap="400">
        ${textHeading}
        <Flex direction="column" gap="100">
          ${tagAndPrice}
        </Flex>
        ${text}
      </Flex>
      <Flex wrap type="half" gap="600">
        ${fields}
      </Flex>
      ${button}
      ${accordion}
    </PageProduct>`,
  metadata: { nestable: true },
}
