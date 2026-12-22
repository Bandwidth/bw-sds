// url=<FIGMA_ORGANISMS_OVERLAY_PANEL>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/OverlayPanel.tsx
// component=OverlayPanel

import figma from "figma";

const instance = figma.selectedInstance;
const rp = figma.helpers.react.renderProp;
const type = instance.getEnum("Type", {
  "Side panel": undefined,
  Modal: "modal",
  Flyout: "flyout",
});
const content = instance.getSlot("Content");
const footer = instance.getSlot("Footer");

// The header is a nested Section header. OverlayPanel takes its title as the
// `heading` prop and renders the close button itself, so the Icon Button in the
// header's Actions slot is not emitted.
const header = instance.findInstance("Section header");
let heading;
if (header.type === "INSTANCE") {
  const titleLayer = header.findInstance("Title");
  if (titleLayer.type === "INSTANCE") {
    heading = titleLayer.getString("Text");
  }
}
const footerProp =
  footer && footer.length > 0 ? figma.code`footer={<>${footer}</>}` : "";

export default {
  id: "OverlayPanel",
  imports: ['import { OverlayPanel } from "compositions";'],
  example: figma.code`<OverlayPanel
      ${rp("type", type)}
      ${rp("heading", heading)}
      ${footerProp}
    >
      ${content}
    </OverlayPanel>`,
  metadata: { nestable: true },
};
