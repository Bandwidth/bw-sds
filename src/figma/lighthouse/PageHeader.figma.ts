// url=<FIGMA_MOLECULES_PAGE_HEADER>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Molecules.tsx
// component=PageHeader

import figma from "figma";

export default {
  id: "PageHeader-5048-8100",
  imports: ['import { PageHeader } from "compositions";'],
  example: figma.code`<PageHeader
      title="Page title"
      subtitle="Supporting text"
      actions={<>{/* Actions slot: Buttons, primary last */}</>}
    />`,
  metadata: { nestable: true },
};
