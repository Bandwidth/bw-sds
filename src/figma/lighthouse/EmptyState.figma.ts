// url=<FIGMA_MOLECULES_EMPTY_STATE>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Molecules.tsx
// component=EmptyState

import figma from "figma";

export default {
  id: "EmptyState-5048-8319",
  imports: ['import { EmptyState } from "compositions";'],
  example: figma.code`<EmptyState
      heading="Nothing here yet"
      subheading="Say what goes here and how to add it."
      actions={<>{/* Actions slot */}</>}
    />`,
  metadata: { nestable: true },
};
