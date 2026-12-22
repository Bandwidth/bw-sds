// url=<FIGMA_MOLECULES_TABLE_FOOTER>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Molecules.tsx
// component=TableFooter

import figma from "figma";

const instance = figma.selectedInstance;
const rangeLayer = instance.findInstance("Range");
const range =
  rangeLayer && rangeLayer.type === "INSTANCE"
    ? rangeLayer.getString("Text")
    : "Range of total";
const paginationLayer = instance.findInstance("Pagination");
const pagination =
  paginationLayer && paginationLayer.type === "INSTANCE"
    ? paginationLayer.executeTemplate().example
    : undefined;

export default {
  id: "TableFooter",
  imports: ['import { TableFooter } from "compositions";'],
  example: figma.code`<TableFooter range="${range}">
  ${pagination}
</TableFooter>`,
  metadata: { nestable: true },
};
