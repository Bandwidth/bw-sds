// url=<FIGMA_MOLECULES_FILTER_DROPDOWN>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Molecules.tsx
// component=FilterDropdown

import figma from "figma";

const instance = figma.selectedInstance;
const label = instance.getString("Label");
// Applied is the dropdown with a value selected. Hover is an interaction
// state the component handles by itself.
const applied = instance.getEnum("State", {
  Default: false,
  Hover: false,
  Applied: true,
});

export default {
  id: "FilterDropdown",
  imports: [
    'import { FilterDropdown } from "compositions";',
    'import { SelectItem } from "primitives";',
  ],
  example: figma.code`<FilterDropdown label="${label}"${applied ? ' defaultSelectedKey="value"' : ""}>
  <SelectItem id="value">Value</SelectItem>
</FilterDropdown>`,
  metadata: { nestable: true },
};
