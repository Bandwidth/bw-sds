// url=<FIGMA_ORGANISMS_SUITE_NAV>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Organisms.tsx
// component=SuiteNav

import figma from "figma";

export default {
  id: "SuiteNav-5010-10941",
  imports: [
    'import { SuiteNav } from "compositions";',
    'import { Search } from "primitives";',
  ],
  example: figma.code`<SuiteNav
      start={<>{/* Logo and account SelectField */}</>}
      search={<Search aria-label="Search" placeholder="Search" />}
      end={<>{/* NavigationPills, AppSuite, account menu */}</>}
    />`,
  metadata: { nestable: true },
};
