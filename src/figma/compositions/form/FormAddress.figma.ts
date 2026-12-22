// url=<FIGMA_FORMS_FORM_ADDRESS>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Forms/Forms.tsx
// component=FormAddress

import figma from "figma";

// The Figma component has no properties: its fields are fixed, as in code.
export default {
  id: "FormAddress",
  imports: ['import { FormAddress } from "compositions";'],
  example: figma.code`<FormAddress
  states={[{ id: "NC", name: "North Carolina" }]}
  onSubmit={() => {}}
/>`,
  metadata: { nestable: true },
};
