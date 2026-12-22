// url=<FIGMA_ORGANISMS_DASHBOARD_WIDGET>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/DashboardWidget.tsx
// component=DashboardWidget

import figma from "figma";

const instance = figma.selectedInstance;
const rp = figma.helpers.react.renderProp;
const type = instance.getEnum("Type", {
  Chart: undefined,
  List: "list",
  Metric: "metric",
});
const mode = instance.getEnum("Mode", {
  View: undefined,
  Customize: "customize",
});
const isSelected = instance.getBoolean("Selected", {
  true: true,
  false: undefined,
});
const content = instance.getSlot("Content");

// The texts are nested instances, read by layer name. Chart and List have a
// Title and a Time range; Metric has a Label, a Value and a Change.
function textOf(layerName: string) {
  const layer = instance.findInstance(layerName);
  if (layer.type !== "INSTANCE") return undefined;
  return layer.getString("Text");
}
const isMetric = type === "metric";
const title = isMetric ? textOf("Label") : textOf("Title");
const timeRange = isMetric ? undefined : textOf("Time range");
const value = isMetric ? textOf("Value") : undefined;
const change = isMetric ? textOf("Change") : undefined;

// Not emitted: the More button shows when `menu` is passed, and the Drag
// handle and Remove buttons come with mode="customize". Figma draws the
// buttons but holds no menu items or handlers.
const hasContent = !isMetric && content && content.length > 0;

export default {
  id: "DashboardWidget",
  imports: ['import { DashboardWidget } from "compositions";'],
  example: hasContent
    ? figma.code`<DashboardWidget
      ${rp("type", type)}
      ${rp("mode", mode)}
      ${rp("isSelected", isSelected)}
      ${rp("title", title)}
      ${rp("timeRange", timeRange)}
    >
      ${content}
    </DashboardWidget>`
    : figma.code`<DashboardWidget
      ${rp("type", type)}
      ${rp("mode", mode)}
      ${rp("isSelected", isSelected)}
      ${rp("title", title)}
      ${rp("timeRange", timeRange)}
      ${rp("value", value)}
      ${rp("change", change)}
    />`,
  metadata: { nestable: true },
};
