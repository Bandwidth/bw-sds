// url=<FIGMA_ORGANISMS_DASHBOARD_WIDGET>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Organisms.tsx
// component=DashboardWidget

import figma from "figma";

const instance = figma.selectedInstance;
const rp = figma.helpers.react.renderProp;
const type = instance.getEnum("Type", { List: "list", Metric: "metric" });
const isCustomizing = instance.getEnum("Mode", { Customize: true });

export default {
  id: "DashboardWidget-5045-7954",
  imports: ['import { DashboardWidget } from "compositions";'],
  example: figma.code`<DashboardWidget${rp("type", type)}${rp("isCustomizing", isCustomizing)} title="Widget title">
      {/* Content slot */}
    </DashboardWidget>`,
  metadata: { nestable: true },
};
