// url=<FIGMA_ORGANISMS_DATA_TABLE>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Organisms.tsx
// component=DataTable

import figma from "figma";

const instance = figma.selectedInstance;
const rp = figma.helpers.react.renderProp;
const state = instance.getEnum("State", {
  Default: undefined,
  Loading: "isLoading",
  Linked: "isLinked",
});
const rows = instance.getSlot("Rows");
// The Table actions row and its Columns menu (TableActionColumns) are
// rendered by DataTable itself when the prop is set.
const interactiveColumns = instance.getBoolean("Interactive columns", {
  true: true,
  false: undefined,
});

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
  example: figma.code`<DataTable aria-label="Describe the table" selectionMode="multiple" ${state} ${rp("interactiveColumns", interactiveColumns)}>
      ${head}
      <TableBody>
        ${rows}
      </TableBody>
    </DataTable>`,
  metadata: { nestable: true },
};
