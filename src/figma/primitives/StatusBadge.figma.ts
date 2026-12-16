// url=<FIGMA_ATOMS_STATUS_BADGE>
// source=https://github.com/figma/sds/blob/main/src/ui/primitives/StatusBadge/StatusBadge.tsx
// component=StatusBadge

import figma from "figma";

const instance = figma.selectedInstance;
const status = instance.getEnum("Status", {
  Active: "active",
  "Ready to activate": "ready",
  Pending: "pending",
  Provisioning: "provisioning",
  Failed: "failed",
  "Not available": "unavailable",
});

export default {
  id: "StatusBadge",
  imports: ['import { StatusBadge } from "primitives";'],
  example: figma.code`<StatusBadge status="${status}" />`,
  metadata: { nestable: true },
};
