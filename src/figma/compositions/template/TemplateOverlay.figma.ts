// url=<FIGMA_TEMPLATES_OVERLAYS>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Templates.tsx
// component=TemplateOverlay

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

const type = instance.getEnum("Type", {
  "Side panel": undefined,
  Modal: "modal",
  Flyout: "flyout",
});
// TemplateOverlay takes the panel's title, content and footer as its own
// props and renders the OverlayPanel itself, so they are read from the nested
// Overlay panel. The page underneath is not part of TemplateOverlay: it is
// rendered beside it, here by its own Code Connect file.
const panel = instance.findConnectedInstance("OverlayPanel");
let title = "Title";
let content;
let footer;
if (panel && panel.type === "INSTANCE") {
  content = panel.getSlot("Content");
  footer = panel.getSlot("Footer");
  const header = panel.findInstance("Section header");
  if (header.type === "INSTANCE") {
    const titleLayer = header.findInstance("Title");
    if (titleLayer.type === "INSTANCE") title = titleLayer.getString("Text");
  }
}
const page = nested("TemplateObjectCollection");

export default {
  id: "TemplateOverlay",
  imports: ['import { TemplateOverlay } from "compositions";'],
  example: figma.code`<>
  ${page}
  <TemplateOverlay${type ? figma.code`\n    type="${type}"` : ""}
    title="${title}"
    open={open}
    onDismiss={() => setOpen(false)}${footer && footer.length > 0 ? figma.code`\n    footer={<>${footer}</>}` : ""}
  >
    ${content}
  </TemplateOverlay>
</>`,
  metadata: { nestable: true },
};
