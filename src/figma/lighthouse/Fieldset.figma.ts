// url=<FIGMA_INPUTS_FIELDSET>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/primitives/Fieldset/Fieldset.tsx
// component=Fieldset

import figma from "figma";

const instance = figma.selectedInstance;
const legend = instance.getString("Legend");

export default {
  id: "Fieldset-5132-15057",
  imports: ['import { FieldGroup, Fieldset, Legend } from "primitives";'],
  example: figma.code`<Fieldset>
      <Legend>${legend}</Legend>
      <FieldGroup>{/* Fields */}</FieldGroup>
    </Fieldset>`,
  metadata: { nestable: true },
};
