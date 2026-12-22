// url=<FIGMA_TEMPLATES_OVERLAYS>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Templates.tsx
// component=TemplateOverlay

import figma from "figma";

const instance = figma.selectedInstance;

const type = instance.getEnum("Type", {
  "Side panel": undefined,
  Modal: "modal",
  Flyout: "flyout",
});
// TemplateOverlay takes the panel's title, content and footer as its own
// props and renders the OverlayPanel itself, so they are read from the nested
// Overlay panel. The page underneath is not part of TemplateOverlay and is
// left to its own Code Connect file: rendering a whole page here as well ran
// Figma's template runtime out of memory.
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
export default {
  id: "TemplateOverlay",
  imports: ['import { TemplateOverlay } from "compositions";'],
  example: figma.code`<>
  {/* The page underneath, for example a TemplateObjectCollection */}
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
