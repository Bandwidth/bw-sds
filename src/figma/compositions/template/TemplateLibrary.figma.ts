// url=<FIGMA_TEMPLATES_LIBRARY>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Templates.tsx
// component=TemplateLibrary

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

const hasDropZone = instance.getBoolean("Has drop zone");
// The Content slot holds two Section cards side by side: the list of files,
// then the details of the selected file. In code the first is the children
// and the second goes in `details`. If the slot holds anything else, all of
// it is emitted as the children.
const content = instance.getSlot("Content");
const cards = instance.findConnectedInstances(
  (node) => node.codeConnectId() === "SectionCard",
);
const list = cards.length === 2 ? cards[0].executeTemplate().example : content;
const details =
  cards.length === 2 ? cards[1].executeTemplate().example : undefined;

export default {
  id: "TemplateLibrary",
  imports: ['import { TemplateLibrary } from "compositions";'],
  example: figma.code`<TemplateLibrary${named("topNav", "TopNav")}${named("leftNav", "LeftNav")}${slotProp("header", nested("PageHeader"))}${slotProp("filters", nested("FilterBar"))}${slotProp("dropZone", nested("DropZone"), hasDropZone)}${slotProp("details", details)}
>
  ${list}
</TemplateLibrary>`,
  metadata: { nestable: true },
};
