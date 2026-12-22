// url=<FIGMA_MOLECULES_BULK_ACTION_BAR>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Molecules.tsx
// component=BulkActionBar

import figma from "figma";

const instance = figma.selectedInstance;
const countLayer = instance.findInstance("Count");
const count =
  countLayer && countLayer.type === "INSTANCE"
    ? countLayer.getString("Text")
    : "Selected count";
const actions = instance.getSlot("Bulk actions");

export default {
  id: "BulkActionBar",
  imports: ['import { BulkActionBar } from "compositions";'],
  example: figma.code`<BulkActionBar count="${count}" onClear={() => {}}>
  ${actions}
</BulkActionBar>`,
  metadata: { nestable: true },
};
