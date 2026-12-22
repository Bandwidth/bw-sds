// url=<FIGMA_TEMPLATES_OBJECT_DETAILS>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Templates.tsx
// component=TemplateObjectDetails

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

const state = instance.getEnum("State", {
  Default: undefined,
  Provisioning: "provisioning",
  Loading: "loading",
  Error: "error",
});
const showAnnotations = instance.getBoolean("Show annotations");
const hasStatusRegion = instance.getBoolean("Has status region");
const hasNotification = instance.getBoolean("Has notification");
const hasFocusedViews = instance.getBoolean("Has focused views");
const hasMoreViews = instance.getBoolean("Has more views");
const hasCountryView = instance.getBoolean("Has country view");
const hasWidgets = instance.getBoolean("Has widgets");
const hasRightRail = instance.getBoolean("Has right rail");
const hasActionBar = instance.getBoolean("Has action bar");
const content = instance.getSlot("Content");

// Loading shows a skeleton and Error an Empty state in place of the regions,
// so only the Default and Provisioning states emit them.
const hasRegions = !state || state === "provisioning";
// The Provisioning variant always shows its notification.
const showNotification = state === "provisioning" || hasNotification;
// Focused views: the Tabs, then the optional "more views" button and the
// optional country view select.
const tabs = nested("Tabs");
const moreViews = hasMoreViews ? nested("IconButton") : undefined;
const countryView = hasCountryView ? nested("SelectField") : undefined;
// The right rail holds one Section card.
const rail = instance.findInstance("Section card", {
  path: ["Right rail (optional)"],
});
const aside =
  rail && rail.type === "INSTANCE" ? rail.executeTemplate().example : undefined;
const children = state === "error" ? nested("EmptyState") : content;

export default {
  id: "TemplateObjectDetails",
  imports: ['import { TemplateObjectDetails } from "compositions";'],
  example: figma.code`<TemplateObjectDetails${slotProp("topNav", nested("TopNav"))}${slotProp("leftNav", nested("LeftNav"))}${state ? figma.code`\n  state="${state}"` : ""}${showAnnotations && hasRegions ? figma.code`\n  showRegions` : ""}${slotProp("header", nested("ObjectHeader"), state !== "error")}${slotProp("status", nested("StatusRegion"), hasRegions && hasStatusRegion)}${slotProp("notification", nested("Notification"), hasRegions && showNotification)}${hasRegions && hasFocusedViews ? figma.code`\n  views={<>${tabs}${moreViews}${countryView}</>}` : ""}${hasRegions && hasWidgets ? figma.code`\n  widgets={<>{/* Widgets */}</>}` : ""}${slotProp("aside", aside, hasRegions && hasRightRail)}${slotProp("actionBar", nested("ActionBar"), state !== "error" && hasActionBar)}
>
  ${children}
</TemplateObjectDetails>`,
  metadata: { nestable: true },
};
