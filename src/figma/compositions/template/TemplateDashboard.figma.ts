// url=<FIGMA_TEMPLATES_DASHBOARD>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Templates.tsx
// component=TemplateDashboard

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
  View: undefined,
  Customize: "customize",
  Loading: "loading",
  Empty: "empty",
});
// The Content slot holds the rows of Dashboard widgets and, while
// customizing, the Drop zone. In code each widget sits in a DashboardGridItem
// whose `size` is the number of the 12 columns it spans. In the Loading and
// Empty states every widget in the slot is drawn in that state; in code the
// widgets take it from the template, so their own `state` can be left out.
const content = instance.getSlot("Content");
const isCustomizing = state === "customize";

export default {
  id: "TemplateDashboard",
  imports: [
    'import { DashboardGridItem, TemplateDashboard } from "compositions";',
  ],
  example: figma.code`<TemplateDashboard${named("topNav", "TopNav")}${named("leftNav", "LeftNav")}${state ? figma.code`\n  state="${state}"` : ""}${slotProp("header", nested("PageHeader"))}${slotProp("notification", nested("Notification"), isCustomizing)}${slotProp("customizePanel", nested("OverlayPanel"), isCustomizing)}
>
  ${content}
</TemplateDashboard>`,
  metadata: { nestable: true },
};
