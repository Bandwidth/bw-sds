// url=<FIGMA_ORGANISMS_SECTION_CARD>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Organisms.tsx
// component=SectionCard

import figma from "figma";

const instance = figma.selectedInstance;
const rp = figma.helpers.react.renderProp;
const variant = instance.getEnum("Style", { List: "list" });
const title = instance.getBoolean("Has header", {
  true: "Section title",
  false: undefined,
});

export default {
  id: "SectionCard-5050-8422",
  imports: ['import { SectionCard } from "compositions";'],
  example: figma.code`<SectionCard${rp("variant", variant)}${rp("title", title)}>
      {/* Content slot */}
    </SectionCard>`,
  metadata: { nestable: true },
};
