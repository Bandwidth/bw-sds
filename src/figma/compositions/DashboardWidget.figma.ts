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
const state = instance.getEnum("State", {
  Default: undefined,
  Loading: "loading",
  Empty: "empty",
  Error: "error",
});
const content = instance.getSlot("Content");

// The texts are nested instances, read by layer name. Chart and List have a
// Title and a Time range; Metric has a Label, a Value and a Change. `path`
// names a frame the layer must be inside.
function textOf(layerName: string, path?: string[]) {
  const layer = path
    ? instance.findInstance(layerName, { path })
    : instance.findInstance(layerName);
  if (layer.type !== "INSTANCE") return undefined;
  return layer.getString("Text");
}
const isMetric = type === "metric";
const title = isMetric ? textOf("Label") : textOf("Title");
const timeRange = isMetric ? undefined : textOf("Time range");
const value = isMetric && !state ? textOf("Value") : undefined;
const change = isMetric && !state ? textOf("Change") : undefined;

// Empty and Error say what happened in place of the content. On a Chart or a
// List the two lines sit in the Content slot, in a frame named after the
// state; on a Metric they are the Value and Change layers. Loading has no
// text: the component draws its skeletons.
const hasMessage = state === "empty" || state === "error";
const stateFrame = [state === "empty" ? "Empty content" : "Error content"];
const message = !hasMessage
  ? undefined
  : isMetric
    ? textOf("Value")
    : textOf("Title", stateFrame);
const details = !hasMessage
  ? undefined
  : isMetric
    ? textOf("Change")
    : textOf("Description", stateFrame);
// Error: the "Try again" button (a link on a Metric) shows when onRetry is
// passed.
const retry = state === "error" ? instance.findInstance("Retry") : undefined;
const onRetry = retry && retry.type === "INSTANCE" ? "onRetry={() => {}}" : "";

// Not emitted: the More button shows when `menu` is passed, and the Drag
// handle and Remove buttons come with mode="customize". Figma draws the
// buttons but holds no menu items or handlers.
// In a state other than Default the Content slot holds the drawing of that
// state, which the component renders itself, so it is not passed as children.
const hasContent = !isMetric && !state && content && content.length > 0;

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
      ${rp("state", state)}
      ${rp("title", title)}
      ${rp("timeRange", timeRange)}
      ${rp("value", value)}
      ${rp("change", change)}
      ${rp("message", message)}
      ${rp("details", details)}
      ${onRetry}
    />`,
  metadata: { nestable: true },
};
