// url=<FIGMA_MOLECULES_BULK_ACTION_BAR>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Molecules.tsx
// component=BulkActionBar

import figma from "figma";

export default {
  id: "BulkActionBar-5048-8138",
  imports: ['import { BulkActionBar } from "compositions";'],
  example: figma.code`<BulkActionBar count="25 selected" onClear={() => {}}>
      {/* Bulk actions slot: small Buttons */}
    </BulkActionBar>`,
  metadata: { nestable: true },
};
