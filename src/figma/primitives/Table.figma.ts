// url=<FIGMA_BUILT_TABLE>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/primitives/Table/Table.tsx
// component=Table

import figma from "figma";

export default {
  id: "Table",
  imports: [
    'import { Table, TableBody, TableCell, TableColumn, TableHead, TableRow } from "primitives";',
  ],
  example: figma.code`<Table aria-label="Table">
      <TableHead>
        <TableColumn isRowHeader>Name</TableColumn>
        <TableColumn>Type</TableColumn>
      </TableHead>
      <TableBody>
        <TableRow>
          <TableCell>Cell</TableCell>
          <TableCell>Cell</TableCell>
        </TableRow>
      </TableBody>
    </Table>`,
  metadata: { nestable: true },
};
