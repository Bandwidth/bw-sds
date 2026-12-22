// url=<FIGMA_ATOMS_PROGRESS_BAR>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/primitives/ProgressBar/ProgressBar.tsx
// component=ProgressBar

import figma from "figma";

const instance = figma.selectedInstance;
const state = instance.getEnum("State", {
  "In progress": "in-progress",
  Complete: "complete",
  Failed: "failed",
});
const statusLayer = instance.findText("Status");
const status = statusLayer.type === "TEXT" ? statusLayer.textContent : "";

export default {
  id: "ProgressBar",
  imports: ['import { ProgressBar } from "primitives";'],
  example: figma.code`<ProgressBar aria-label="Progress" state="${state}" value={60} status="${status}" />`,
  metadata: { nestable: true },
};
