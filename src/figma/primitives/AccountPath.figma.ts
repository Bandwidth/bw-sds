// url=<FIGMA_ATOMS_ACCOUNT_PATH>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/primitives/AccountPath/AccountPath.tsx
// component=AccountPath

import figma from "figma";

const instance = figma.selectedInstance;
const gan = instance.getString("GAN");
const san = instance.getString("SAN");
const level3 = instance.getString("Level 3");
const levels = instance.getEnum("Levels", { "2": 2, "3": 3 });

export default {
  id: "AccountPath",
  imports: ['import { AccountPath } from "primitives";'],
  example:
    levels === 3
      ? figma.code`<AccountPath levels={["${gan}", "${san}", "${level3}"]} />`
      : figma.code`<AccountPath levels={["${gan}", "${san}"]} />`,
  metadata: { nestable: true },
};
