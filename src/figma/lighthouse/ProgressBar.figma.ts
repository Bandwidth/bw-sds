// url=<FIGMA_STATUS_PROGRESS_BAR>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/primitives/ProgressBar/ProgressBar.tsx
// component=ProgressBar

import figma from "figma";

const instance = figma.selectedInstance;
const rp = figma.helpers.react.renderProp;
const state = instance.getEnum("State", {
  "In progress": "in-progress",
  Complete: "complete",
  Failed: "failed",
});

export default {
  id: "ProgressBar-5025-4960",
  imports: ['import { ProgressBar } from "primitives";'],
  example: figma.code`<ProgressBar aria-label="Progress"${rp("state", state)} value={40}>
      40 of 100
    </ProgressBar>`,
  metadata: { nestable: true },
};
