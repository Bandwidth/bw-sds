// url=<FIGMA_MOLECULES_TABLE_FOOTER>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Molecules.tsx
// component=TableFooter

import figma from "figma";

export default {
  id: "TableFooter-5048-8158",
  imports: [
    'import { TableFooter } from "compositions";',
    'import { Pagination } from "primitives";',
  ],
  example: figma.code`<TableFooter range="1 to 25 of 1,204">
      <Pagination>{/* PaginationPrevious, PaginationList, PaginationNext */}</Pagination>
    </TableFooter>`,
  metadata: { nestable: true },
};
