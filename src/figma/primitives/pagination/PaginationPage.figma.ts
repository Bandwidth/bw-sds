// url=<FIGMA_PAGINATION_PAGINATION_PAGE>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/primitives/Pagination/Pagination.tsx
// component=PaginationPage

import figma from "figma";

const instance = figma.selectedInstance;
const rp = figma.helpers.react.renderProp;

const number = instance.getString("Number");
const current = instance.getEnum("State", {
  Default: undefined,
  Hover: undefined,
  Current: true,
  "Current Hover": true,
});
// Figma has no link property. `href` is required in code, so the snippet shows
// the usual page link.
const href = `?page=${number}`;

export default {
  id: "PaginationPage",
  imports: ['import { PaginationPage } from "primitives";'],
  example: figma.code`<PaginationPage
      ${rp("current", current)}
      ${rp("href", href)}
    >
      ${number}
    </PaginationPage>`,
  metadata: { nestable: true },
};
