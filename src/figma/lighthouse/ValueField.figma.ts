// url=<FIGMA_MOLECULES_FIELD>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Molecules.tsx
// component=ValueField

import figma from "figma";

export default {
  id: "ValueField-5048-8130",
  imports: ['import { ValueField } from "compositions";'],
  example: figma.code`<ValueField label="Label">{/* Value slot */}</ValueField>`,
  metadata: { nestable: true },
};
