// url=<FIGMA_TABLE_TABLE>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/primitives/Table/Table.tsx
// component=Table

import figma from "figma";

export default {
  id: "Table-5132-15115",
  imports: [
    'import { Table, TableBody, TableCell, TableColumn, TableHead, TableRow } from "primitives";',
  ],
  example: figma.code`<Table aria-label="Table">
      <TableHead>
        <TableColumn isRowHeader>Column header</TableColumn>
      </TableHead>
      <TableBody>
        <TableRow>
          <TableCell>Value</TableCell>
        </TableRow>
      </TableBody>
    </Table>`,
  metadata: { nestable: true },
};
