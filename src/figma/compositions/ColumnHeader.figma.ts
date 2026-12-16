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
const label = instance.getString("Label");

export default {
  id: "ColumnHeader",
  imports: ['import { ColumnHeader } from "compositions";'],
  example: figma.code`<ColumnHeader sort="${sort}">${label}</ColumnHeader>`,
  metadata: { nestable: true },
};
