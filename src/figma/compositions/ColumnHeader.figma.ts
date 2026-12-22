// url=<FIGMA_MOLECULES_COLUMN_HEADER>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Molecules.tsx
// component=ColumnHeader

import figma from "figma";

const instance = figma.selectedInstance;
const sort = instance.getEnum("Sort", {
  Unsorted: "unsorted",
  Ascending: "ascending",
  Descending: "descending",
  None: "none",
});
// The label is the text of the nested Text Small layer.
const labelLayer = instance.findInstance("Label");
const label =
  labelLayer && labelLayer.type === "INSTANCE"
    ? labelLayer.getString("Text")
    : "Column header";

export default {
  id: "ColumnHeader",
  imports: ['import { ColumnHeader } from "compositions";'],
  example: figma.code`<ColumnHeader sort="${sort}">${label}</ColumnHeader>`,
  metadata: { nestable: true },
};
