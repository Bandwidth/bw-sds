// url=<FIGMA_BUILT_FIELDSET>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/primitives/Fieldset/Fieldset.tsx
// component=Fieldset

import figma from "figma";

const instance = figma.selectedInstance;
const legend = instance.getString("Legend");

const field = instance.findInstance("Input Field");
let fieldCode;
if (field && field.type === "INSTANCE") {
  fieldCode = field.executeTemplate().example;
}

export default {
  id: "Fieldset",
  imports: ['import { FieldGroup, Fieldset, Legend } from "primitives";'],
  example: figma.code`<Fieldset>
      <Legend>${legend}</Legend>
      <FieldGroup>
        ${fieldCode}
      </FieldGroup>
    </Fieldset>`,
  metadata: { nestable: true },
};
