// url=<FIGMA_ATOMS_COUNTRY>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/primitives/Country/Country.tsx
// component=Country

import figma from "figma";

const instance = figma.selectedInstance;
const code = instance.getString("Code");
const showName = instance.getEnum("Show name", { True: true, False: false });
const name = instance.getString("Name");

export default {
  id: "Country",
  imports: ['import { Country } from "primitives";'],
  example: showName
    ? figma.code`<Country code="${code}" name="${name}" />`
    : figma.code`<Country code="${code}" />`,
  metadata: { nestable: true },
};
