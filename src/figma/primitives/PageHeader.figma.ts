// url=<FIGMA_MOLECULES_PAGE_HEADER>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Molecules.tsx
// component=PageHeader

import figma from "figma";

const instance = figma.selectedInstance;
const title = instance.findInstance("Title")?.getString("Text");
const subtitle = instance.findInstance("Subtitle")?.getString("Text");
const actions = instance.getSlot("Actions");

export default {
  id: "PageHeader",
  imports: ['import { PageHeader } from "compositions";'],
  example: figma.code`<PageHeader
      title="${title}"
      subtitle="${subtitle}"
      actions={<>${actions}</>}
    />`,
  metadata: { nestable: true },
};
