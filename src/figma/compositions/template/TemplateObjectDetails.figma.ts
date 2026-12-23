// url=<FIGMA_TEMPLATES_OBJECT_DETAILS>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Templates.tsx
// component=TemplateObjectDetails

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
// A region that is off is not searched for: a search that finds nothing walks
// the whole page, and on the Default and Provisioning variants that ran
// Figma's template runtime out of memory.
function nested(id: string, isOn: boolean = true, path?: string[]) {
  if (!isOn) return undefined;
  const found = path
    ? instance.findConnectedInstance(id, { path })
    : instance.findConnectedInstance(id);
  return found && found.type === "INSTANCE"
    ? found.executeTemplate().example
    : undefined;
}
// One prop line holding a nested snippet, or nothing when it is off.
function slotProp(name: string, snippet: unknown) {
  return snippet ? figma.code`\n  ${name}={${snippet}}` : "";
}

const state = instance.getEnum("State", {
  Default: undefined,
  Provisioning: "provisioning",
  "Provisioning failed": "provisioning-failed",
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
// so only the Default state and the two Provisioning states emit them.
const isProvisioning =
  state === "provisioning" || state === "provisioning-failed";
const hasRegions = !state || isProvisioning;
// The Provisioning variants always show their notification. On Provisioning
// failed it is the alert with the "Try again" button, printed by the
// Notification's own file.
const showNotification = isProvisioning || hasNotification;
// Focused views: the Tabs, then the optional "more views" button and the
// optional country view select.
const hasViews = hasRegions && hasFocusedViews;
// These three are looked for inside the "Focused views" frame only: the page
// has other icon buttons and selects (the Identifier's copy button is one).
const inViews = ["Focused views"];
const tabs = nested("Tabs", hasViews, inViews);
const moreViews = nested("IconButton", hasViews && hasMoreViews, inViews);
const countryView = nested("SelectField", hasViews && hasCountryView, inViews);
// The right rail holds one Section card.
const rail =
  hasRegions && hasRightRail
    ? instance.findInstance("Section card", {
        path: ["Right rail (optional)"],
      })
    : undefined;
const aside =
  rail && rail.type === "INSTANCE" ? rail.executeTemplate().example : undefined;
// While loading the template shows its own skeleton and takes no children;
// the variant keeps its Content slot underneath, which has no snippet then.
const children =
  state === "error"
    ? nested("EmptyState")
    : state === "loading"
      ? "{/* Nothing while loading: the template shows its skeleton */}"
      : content;

export default {
  id: "TemplateObjectDetails",
  imports: ['import { TemplateObjectDetails } from "compositions";'],
  example: figma.code`<TemplateObjectDetails${named("topNav", "TopNav")}${named("leftNav", "LeftNav")}${state ? figma.code`\n  state="${state}"` : ""}${showAnnotations && hasRegions ? figma.code`\n  showRegions` : ""}${named("header", "ObjectHeader", state !== "error")}${slotProp("status", nested("StatusRegion", hasRegions && hasStatusRegion))}${slotProp("notification", nested("Notification", hasRegions && showNotification))}${hasViews ? figma.code`\n  views={<>${tabs}${moreViews}${countryView}</>}` : ""}${hasRegions && hasWidgets ? figma.code`\n  widgets={<>{/* Widgets */}</>}` : ""}${slotProp("aside", aside)}${slotProp("actionBar", nested("ActionBar", state !== "error" && hasActionBar))}
>
  ${children}
</TemplateObjectDetails>`,
  metadata: { nestable: true },
};
