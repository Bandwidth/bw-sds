// url=<FIGMA_MOLECULES_ACTION_BAR>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Molecules.tsx
// component=ActionBar

import figma from "figma";

export default {
  id: "ActionBar-5048-8296",
  imports: ['import { ActionBar } from "compositions";'],
  example: figma.code`<ActionBar
      start={<>{/* Start slot, for example Save draft */}</>}
      end={<>{/* End slot: Back and Continue */}</>}
    />`,
  metadata: { nestable: true },
};
