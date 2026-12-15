// url=<FIGMA_IMAGE_IMAGE>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/primitives/Image/Image.tsx
// component=Image

import figma from "figma";

const instance = figma.selectedInstance;
const rp = figma.helpers.react.renderProp;
const aspectRatio = instance.getEnum("Aspect Ratio", {
  "1-1": "1-1",
  "4-3": "4-3",
  "16-9": "16-9",
});
const variant = instance.getEnum("Variant", { Default: "default" });

export default {
  id: "Image-5132-15083",
  imports: ['import { Image } from "primitives";'],
  example: figma.code`<Image alt="Always use alt text"${rp("aspectRatio", aspectRatio)}${rp("variant", variant)} />`,
  metadata: { nestable: true },
};
