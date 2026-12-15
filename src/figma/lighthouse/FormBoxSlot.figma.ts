// url=<FIGMA_FORMS_FORM_SLOT>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Forms/Forms.tsx
// component=FormBox

import figma from "figma";

export default {
  id: "FormBox-6031-11534",
  imports: ['import { FormBox } from "compositions";'],
  example: figma.code`<FormBox onSubmit={() => {}}>{/* Slot */}</FormBox>`,
  metadata: { nestable: true },
};
