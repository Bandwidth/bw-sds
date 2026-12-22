// url=<FIGMA_TEMPLATES_OBJECT_COLLECTION>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Templates.tsx
// component=TemplateObjectCollection

import figma from "figma";

const instance = figma.selectedInstance;
// A slot shown by the name of the component that goes in it. The component is
// not rendered here: its own Code Connect file does that when it is selected,
// and rendering whole regions inside a page-sized template ran Figma's
// template runtime out of memory.
function named(prop: string, component: string, isOn: boolean = true) {
  return isOn ? "\n  " + prop + "={<" + component + " />}" : "";
}
// A nested component, found by its Code Connect id and rendered by its own
// file. Ids are used, not layer names, so a renamed layer changes nothing.
function nested(id: string) {
  const found = instance.findConnectedInstance(id);
  return found && found.type === "INSTANCE"
    ? found.executeTemplate().example
    : undefined;
}
// One prop line holding a nested snippet, or nothing when it is off.
function slotProp(name: string, snippet: unknown, isOn: boolean = true) {
  return isOn && snippet ? figma.code`\n  ${name}={${snippet}}` : "";
}

const state = instance.getEnum("State", {
  Default: undefined,
  Empty: "empty",
  Loading: "loading",
  "No results": "no-results",
  Error: "error",
});
const hasTabs = instance.getBoolean("Has tabs");
const hasWidgets = instance.getBoolean("Has widgets");
const hasViewSwitcher = instance.getBoolean("Has view switcher");
const hasFilters = instance.getBoolean("Has filters");
const hasFilterPanel = instance.getBoolean("Has filter panel");
const hasSelection = instance.getBoolean("Has selection");
const widgets = instance.getSlot("Widget slot");
// The Content slot holds the Data table and the Table footer, or the Empty
// state. In code the footer can also be passed as `tableFooter`; the template
// then drops it in the states that have no table.
const content = instance.getSlot("Content");
// The bar only shows in the Default state, as in the template.
const showBulkActions = hasSelection && !state;

export default {
  id: "TemplateObjectCollection",
  imports: ['import { TemplateObjectCollection } from "compositions";'],
  example: figma.code`<TemplateObjectCollection${named("topNav", "TopNav")}${named("leftNav", "LeftNav")}${state ? figma.code`\n  state="${state}"` : ""}${slotProp("header", nested("PageHeader"))}${slotProp("tabs", nested("Tabs"), hasTabs)}${hasWidgets && widgets ? figma.code`\n  widgets={<>${widgets}</>}` : ""}${hasViewSwitcher ? figma.code`\n  viewSwitcher="a way to switch views"` : ""}${slotProp("filters", nested("FilterBar"), hasFilters)}${slotProp("filterPanel", nested("FilterPanel"), hasFilterPanel)}${showBulkActions ? figma.code`\n  hasSelection` : ""}${slotProp("bulkActions", nested("BulkActionBar"), showBulkActions)}
>
  ${content}
</TemplateObjectCollection>`,
  metadata: { nestable: true },
};
