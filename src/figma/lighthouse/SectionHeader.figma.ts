// url=<FIGMA_MOLECULES_SECTION_HEADER>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Molecules.tsx
// component=SectionHeader

import figma from "figma";

const instance = figma.selectedInstance;
const rp = figma.helpers.react.renderProp;
const subtitle = instance.getBoolean("Has subtitle", {
  true: "Supporting text",
  false: undefined,
});

export default {
  id: "SectionHeader-5048-8123",
  imports: ['import { SectionHeader } from "compositions";'],
  example: figma.code`<SectionHeader
      title="Section title"${rp("subtitle", subtitle)}
      actions={<>{/* Actions slot */}</>}
    />`,
  metadata: { nestable: true },
};
