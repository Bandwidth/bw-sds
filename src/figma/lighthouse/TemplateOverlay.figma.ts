// url=<FIGMA_TEMPLATES_OVERLAYS>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Templates.tsx
// component=TemplateOverlay

import figma from "figma";

const instance = figma.selectedInstance;
const rp = figma.helpers.react.renderProp;
const type = instance.getEnum("Type", {
  "Side panel": "side-panel",
  Modal: "modal",
  Flyout: "flyout",
});

export default {
  id: "TemplateOverlay-5042-7770",
  imports: ['import { OverlayPanel, TemplateOverlay } from "compositions";'],
  example: figma.code`<TemplateOverlay${rp("type", type)} onDismiss={() => {}}>
      <OverlayPanel${rp("type", type)} title="Item title" onClose={() => {}}>
        {/* Content */}
      </OverlayPanel>
    </TemplateOverlay>`,
};
