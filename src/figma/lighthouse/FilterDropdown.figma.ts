// url=<FIGMA_MOLECULES_FILTER_DROPDOWN>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Molecules.tsx
// component=FilterDropdown

import figma from "figma";

const instance = figma.selectedInstance;
const rp = figma.helpers.react.renderProp;
const label = instance.getString("Label");

export default {
  id: "FilterDropdown-5098-10919",
  imports: [
    'import { FilterDropdown } from "compositions";',
    'import { ListBoxItem } from "primitives";',
  ],
  example: figma.code`<FilterDropdown${rp("label", label)}>
      <ListBoxItem id="value">Value</ListBoxItem>
    </FilterDropdown>`,
  metadata: { nestable: true },
};
