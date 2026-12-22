// url=<FIGMA_FORMS_FORM_SLOT>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Forms/Forms.tsx
// component=FormBox

import figma from "figma"

const children = figma.selectedInstance.getSlot("Slot")

export default {
  id: "FormBox",
  imports: ['import { FormBox } from "compositions";'],
  example: figma.code`<FormBox onSubmit={() => {}}>${children}</FormBox>`,
  metadata: { nestable: true },
}
