// url=<FIGMA_PAGES_PHONE_NUMBER_DETAILS>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Pages.tsx
// component=PhoneNumberDetails

import figma from "figma";

export default {
  id: "PhoneNumberDetails-5010-12160",
  imports: [
    'import { AppNav, PhoneNumberDetails, SuiteNav } from "compositions";',
  ],
  example: figma.code`<PhoneNumberDetails suiteNav={<SuiteNav />} appNav={<AppNav />} number="+1 919 555 0142" />`,
};
