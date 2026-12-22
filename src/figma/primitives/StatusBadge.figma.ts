// url=<FIGMA_ATOMS_STATUS_BADGE>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/primitives/StatusBadge/StatusBadge.tsx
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
// With Custom label on, the Label text replaces the status' own wording.
const customLabel = instance.getEnum("Custom label", {
  True: true,
  False: false,
});
const label = instance.getString("Label");

export default {
  id: "StatusBadge",
  imports: ['import { StatusBadge } from "primitives";'],
  example: customLabel
    ? figma.code`<StatusBadge status="${status}">${label}</StatusBadge>`
    : figma.code`<StatusBadge status="${status}" />`,
  metadata: { nestable: true },
};
