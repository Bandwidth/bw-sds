// url=<FIGMA_DATA_ACCOUNT_PATH>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/primitives/AccountPath/AccountPath.tsx
// component=AccountPath

import figma from "figma";

const instance = figma.selectedInstance;
const gan = instance.getString("GAN");
const san = instance.getString("SAN");
const level3 = instance.getEnum("Levels", {
  "3": instance.getString("Level 3"),
  "2": undefined,
});
const levels = [gan, san, level3]
  .filter(Boolean)
  .map((label) => `{ label: "${label}", href: "#" }`)
  .join(", ");

export default {
  id: "AccountPath-5025-4937",
  imports: ['import { AccountPath } from "primitives";'],
  example: figma.code`<AccountPath levels={[${levels}]} />`,
  metadata: { nestable: true },
};
