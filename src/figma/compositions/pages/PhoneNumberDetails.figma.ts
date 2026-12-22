// url=<FIGMA_PAGES_PHONE_NUMBER_DETAILS>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Pages.tsx
// component=PhoneNumberDetails

import figma from "figma";

const instance = figma.selectedInstance;
// The page has no Figma properties: its content is fixed sample data. Only
// the shell is passed in, found by Code Connect id and rendered by its own
// file.
function nested(id: string) {
  const found = instance.findConnectedInstance(id);
  return found && found.type === "INSTANCE"
    ? found.executeTemplate().example
    : undefined;
}
function slotProp(name: string, snippet: unknown) {
  return snippet ? figma.code`\n  ${name}={${snippet}}` : "";
}

export default {
  id: "PhoneNumberDetails",
  imports: ['import { PhoneNumberDetails } from "compositions";'],
  example: figma.code`<PhoneNumberDetails${slotProp("topNav", nested("TopNav"))}${slotProp("leftNav", nested("LeftNav"))}
/>`,
  metadata: { nestable: true },
};
