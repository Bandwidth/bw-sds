// url=<FIGMA_BUILT_LIST_BOX>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/primitives/ListBox/ListBox.tsx
// component=ListBox

import figma from "figma";

const instance = figma.selectedInstance;

const item = instance.findInstance("Menu Item");
let label = "Item";
if (item && item.type === "INSTANCE") {
  const text = item.findText("Label");
  if (text && text.type === "TEXT") {
    label = text.textContent;
  }
}

export default {
  id: "ListBox",
  imports: ['import { ListBox, ListBoxItem } from "primitives";'],
  example: figma.code`<ListBox aria-label="Options">
      <ListBoxItem>${label}</ListBoxItem>
    </ListBox>`,
  metadata: { nestable: true },
};
