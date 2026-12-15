// url=<FIGMA_LIST_BOX_LIST_BOX>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/primitives/ListBox/ListBox.tsx
// component=ListBox

import figma from "figma";

export default {
  id: "ListBox-5132-15084",
  imports: ['import { ListBox, ListBoxItem } from "primitives";'],
  example: figma.code`<ListBox aria-label="Options">
      <ListBoxItem id="one">Item</ListBoxItem>
    </ListBox>`,
  metadata: { nestable: true },
};
