// url=<FIGMA_TEMPLATES_CATALOG>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Templates.tsx
// component=TemplateCatalog

import figma from "figma";

const instance = figma.selectedInstance;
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

const hasTabs = instance.getBoolean("Has tabs");
// The Content slot holds the category groups (a CatalogGroup each in code)
// and, last, the Section card of recent runs. In code that card can also be
// passed as `recent`; it lands in the same place.
const content = instance.getSlot("Content");

export default {
  id: "TemplateCatalog",
  imports: ['import { CatalogGroup, TemplateCatalog } from "compositions";'],
  example: figma.code`<TemplateCatalog${slotProp("topNav", nested("TopNav"))}${slotProp("leftNav", nested("LeftNav"))}${slotProp("header", nested("PageHeader"))}${slotProp("tabs", nested("Tabs"), hasTabs)}${slotProp("filters", nested("FilterBar"))}
>
  ${content}
</TemplateCatalog>`,
  metadata: { nestable: true },
};
