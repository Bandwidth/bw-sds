// url=<FIGMA_ORGANISMS_APP_NAV>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Organisms.tsx
// component=AppNav

import figma from "figma";

const instance = figma.selectedInstance;
const rp = figma.helpers.react.renderProp;
const app = instance.getEnum("App", { Admin: "admin", "BW Admin": "bw-admin" });

export default {
  id: "AppNav-5026-12859",
  imports: ['import { AppNav } from "compositions";'],
  example: figma.code`<AppNav${rp("app", app)}>
      {/* NavigationButtons */}
    </AppNav>`,
  metadata: { nestable: true },
};
