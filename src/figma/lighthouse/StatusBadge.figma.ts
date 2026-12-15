// url=<FIGMA_STATUS_STATUS_BADGE>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/primitives/StatusBadge/StatusBadge.tsx
// component=StatusBadge

import figma from "figma";

const instance = figma.selectedInstance;
const rp = figma.helpers.react.renderProp;
const status = instance.getEnum("Status", {
  Active: "active",
  "Ready to activate": "ready-to-activate",
  Pending: "pending",
  Provisioning: "provisioning",
  Failed: "failed",
  "Not available": "not-available",
});

export default {
  id: "StatusBadge-5024-4912",
  imports: ['import { StatusBadge } from "primitives";'],
  example: figma.code`<StatusBadge${rp("status", status)} />`,
  metadata: { nestable: true },
};
