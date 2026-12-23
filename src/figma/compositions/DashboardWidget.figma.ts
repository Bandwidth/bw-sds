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
// Title and a Time range; Metric has a Label, a Value and a Change.
function textOf(layerName: string) {
  const layer = instance.findInstance(layerName);
  if (layer.type !== "INSTANCE") return undefined;
  return layer.getString("Text");
}
const isMetric = type === "metric";
const title = isMetric ? textOf("Label") : textOf("Title");
const timeRange = isMetric ? undefined : textOf("Time range");
const value = isMetric && !state ? textOf("Value") : undefined;
const change = isMetric && !state ? textOf("Change") : undefined;

// Empty and Error say what happened in place of the content. Loading has no
// text: the component draws its skeletons.
// On a Metric the two lines are the Value and Change layers. On a Chart or a
// List they sit in the Content slot, as a Title and a Description. A lookup
// with a parent path finds nothing inside a slot, so the Description is read
// by its name alone, and the Title is the second layer of that name (the
// first is the widget's own title). The component has the drawn first line
// as its default, so `message` is printed only when the text is another one.
const hasMessage = state === "empty" || state === "error";
const defaultMessage =
  state === "error"
    ? "Could not load this widget"
    : type === "list"
      ? "No items yet"
      : "No data yet";
function slotMessage() {
  const titles = instance.findLayers(
    (node) => node.type === "INSTANCE" && node.name === "Title",
  );
  const second = titles[1];
  if (!second || second.type !== "INSTANCE") return undefined;
  const text = second.getString("Text");
  return text === defaultMessage || text === title ? undefined : text;
}
const message = !hasMessage
  ? undefined
  : isMetric
    ? textOf("Value")
    : slotMessage();
const details = !hasMessage
  ? undefined
  : isMetric
    ? textOf("Change")
    : textOf("Description");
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
