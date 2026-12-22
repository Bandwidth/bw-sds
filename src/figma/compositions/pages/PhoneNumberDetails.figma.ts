// url=<FIGMA_PAGES_PHONE_NUMBER_DETAILS>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Pages.tsx
// component=PhoneNumberDetails

import figma from "figma";

// The page has no Figma properties: its content is fixed sample data. Only
// the shell is passed in. Like the templates, the page names its two navs by
// component and leaves rendering them to their own Code Connect files.
export default {
  id: "PhoneNumberDetails",
  imports: ['import { PhoneNumberDetails } from "compositions";'],
  example: figma.code`<PhoneNumberDetails
  topNav={<TopNav />}
  leftNav={<LeftNav />}
/>`,
  metadata: { nestable: true },
};
