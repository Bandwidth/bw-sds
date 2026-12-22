// url=<FIGMA_FORMS_FORM_NEWSLETTER>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/primitives/Fieldset/Fieldset.tsx
// component=Form

import figma from "figma"

const children = figma.properties.children(["Input Field", "Button"])

export default {
  id: "FormBox",
  imports: ['import { Form } from "primitives";'],
  example: figma.code`<Form singleLine onSubmit={() => {}}>
      ${children}
    </Form>`,
  metadata: { nestable: true },
}
