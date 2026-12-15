// url=<FIGMA_MOLECULES_FORM_ADDRESS>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Molecules.tsx
// component=FormAddress

import figma from "figma";

export default {
  id: "FormAddress-5010-10782",
  imports: ['import { FormAddress } from "compositions";'],
  example: figma.code`<FormAddress states={["NC", "NY"]} onSubmit={() => {}} />`,
};
