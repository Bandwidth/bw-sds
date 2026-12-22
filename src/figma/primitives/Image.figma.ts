// url=<FIGMA_ATOMS_IMAGE>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/primitives/Image/Image.tsx
// component=Image

import figma from "figma"

const instance = figma.selectedInstance
const rp = figma.helpers.react.renderProp

const aspectRatio = instance.getEnum("Aspect Ratio", {
  "1-1": "1-1",
  "4-3": "4-3",
  "16-9": "16-9",
})
// "rounded" is the default in code, so only the square corners are emitted.
const variant = instance.getEnum("Variant", {
  Rounded: undefined,
  Default: "default",
})

export default {
  id: "Image",
  imports: [
    'import { placeholder } from "images";',
    'import { Image } from "primitives";',
  ],
  example: figma.code`<Image src={placeholder} alt="Always use image alt"${rp("aspectRatio", aspectRatio)}${rp("variant", variant)} />`,
  metadata: { nestable: true },
}
