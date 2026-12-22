// url=<FIGMA_ORGANISMS_DATA_TABLE>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Organisms.tsx
// component=DataTable

import figma from "figma";

const instance = figma.selectedInstance;
const state = instance.getEnum("State", {
  Default: undefined,
  Loading: "isLoading",
  Linked: "isLinked",
});
const rows = instance.getSlot("Rows");

// The header row is a nested Table row (Type=Header or Linked header). Its
// own template renders the TableHead with one DataTableColumn per column.
const headerRow = instance.findInstance("Table row");
let head;
if (headerRow.type === "INSTANCE") {
  head = headerRow.executeTemplate().example;
}

export default {
  id: "DataTable",
  imports: [
    'import { DataTable } from "compositions";',
    'import { TableBody } from "primitives";',
  ],
  example: figma.code`<DataTable aria-label="Describe the table" selectionMode="multiple" ${state}>
      ${head}
      <TableBody>
        ${rows}
      </TableBody>
    </DataTable>`,
  metadata: { nestable: true },
};
