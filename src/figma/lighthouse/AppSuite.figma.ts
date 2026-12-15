// url=<FIGMA_MOLECULES_APP_SUITE>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Molecules.tsx
// component=AppSuite

import figma from "figma";

const instance = figma.selectedInstance;
const rp = figma.helpers.react.renderProp;
const isOpen = instance.getEnum("Open", { True: true, False: undefined });

export default {
  id: "AppSuite-5010-11162",
  imports: ['import { AppSuite } from "compositions";'],
  example: figma.code`<AppSuite${rp("isOpen", isOpen)}>
      {/* Menu content slot: NavigationButtons for each app */}
    </AppSuite>`,
  metadata: { nestable: true },
};
