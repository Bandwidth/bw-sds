// url=<FIGMA_ORGANISMS_TABLE_ACTION_COLUMNS>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/TableActions.tsx
// component=TableActionColumns
// Not mapped: "Columns": the rows are the columns of the DataTable around the menu (TableColumnsContext), one per labelled header cell; they are not passed as children

import figma from "figma";

// DataTable renders this menu itself, in the popover of its Table actions
// button, when `interactiveColumns` is set. On its own it needs a
// TableColumnsContext provider around it.
export default {
  id: "TableActionColumns",
  imports: ['import { TableActionColumns } from "compositions";'],
  example: figma.code`<TableActionColumns />`,
  metadata: { nestable: true },
};
