// url=<FIGMA_ORGANISMS_FILTER_PANEL>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/FilterPanel.tsx
// component=FilterPanel

import figma from "figma";

const instance = figma.selectedInstance;
const rp = figma.helpers.react.renderProp;

// FOLLOWS A DRAFT: "Filter panel (Claude draft, 2026-12-16)" has no component
// properties. It is an Overlay panel (side panel) whose Content slot holds
// one filter rule and whose Footer slot holds the link back to the quick
// filters and Apply, so everything is read from the nested layers.
const nested = { traverseInstances: true };
const titleLayer = instance.findInstance("Title", nested);
let heading;
if (titleLayer.type === "INSTANCE") {
  heading = titleLayer.getString("Text");
}
const ruleLabelLayer = instance.findInstance("Text Small", nested);
let ruleLabel;
if (ruleLabelLayer.type === "INSTANCE") {
  ruleLabel = ruleLabelLayer.getString("Text");
}

// The three Filter dropdowns of the rule, in layer order: column, condition,
// value.
const dropdowns = instance.findLayers(
  (node) => node.type === "INSTANCE" && node.name === "Filter dropdown",
  nested,
);
let column;
let condition;
let value;
if (dropdowns[0] && dropdowns[0].type === "INSTANCE") {
  column = dropdowns[0].executeTemplate().example;
}
if (dropdowns[1] && dropdowns[1].type === "INSTANCE") {
  condition = dropdowns[1].executeTemplate().example;
}
if (dropdowns[2] && dropdowns[2].type === "INSTANCE") {
  value = dropdowns[2].executeTemplate().example;
}
const rule =
  column && condition && value
    ? figma.code`<FilterRule
        ${rp("label", ruleLabel)}
        column={${column}}
        condition={${condition}}
        value={${value}}
      />`
    : "";

// The Text Links, in layer order: new filter, new group, switch to quick
// filters. Each shows when its handler is passed.
const links = instance.findLayers(
  (node) => node.type === "INSTANCE" && node.name === "Text Link",
  nested,
);
function linkText(index: number) {
  const link = links[index];
  if (!link || link.type !== "INSTANCE") return undefined;
  return link.getString("Text");
}
const addFilterLabel = linkText(0);
const addGroupLabel = linkText(1);
const switchToQuickLabel = linkText(2);

const applyButton = instance.findInstance("Button", nested);
let applyLabel;
let isApplyDisabled;
if (applyButton.type === "INSTANCE") {
  applyLabel = applyButton.getString("Label");
  isApplyDisabled = applyButton.getEnum("State", {
    Default: undefined,
    Hover: undefined,
    Disabled: true,
  });
}

export default {
  id: "FilterPanel",
  imports: ['import { FilterPanel, FilterRule } from "compositions";'],
  example: figma.code`<FilterPanel
      ${rp("heading", heading)}
      ${addFilterLabel ? figma.code`addFilterLabel="${addFilterLabel}" onAddFilter={() => {}}` : ""}
      ${addGroupLabel ? figma.code`addGroupLabel="${addGroupLabel}" onAddGroup={() => {}}` : ""}
      ${switchToQuickLabel ? figma.code`switchToQuickLabel="${switchToQuickLabel}" onSwitchToQuick={() => {}}` : ""}
      ${rp("applyLabel", applyLabel)}
      ${rp("isApplyDisabled", isApplyDisabled)}
      onApply={() => {}}
    >
      ${rule}
    </FilterPanel>`,
  metadata: { nestable: true },
};
