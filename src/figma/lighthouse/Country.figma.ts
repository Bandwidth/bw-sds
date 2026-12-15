// url=<FIGMA_DATA_COUNTRY>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/primitives/Country/Country.tsx
// component=Country

import figma from "figma";

const instance = figma.selectedInstance;
const rp = figma.helpers.react.renderProp;
const code = instance.getString("Code");
const name = instance.getString("Name");
const showName = instance.getEnum("Show name", {
  True: true,
  False: undefined,
});

export default {
  id: "Country-5024-4923",
  imports: ['import { Country } from "primitives";'],
  example: figma.code`<Country${rp("code", code)}${rp("name", name)}${rp("showName", showName)} />`,
  metadata: { nestable: true },
};
