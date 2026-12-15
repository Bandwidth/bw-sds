// url=<FIGMA_ORGANISMS_OVERLAY_PANEL>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Organisms.tsx
// component=OverlayPanel

import figma from "figma";

const instance = figma.selectedInstance;
const rp = figma.helpers.react.renderProp;
const type = instance.getEnum("Type", { Modal: "modal", Flyout: "flyout" });

export default {
  id: "OverlayPanel-5050-8946",
  imports: ['import { OverlayPanel } from "compositions";'],
  example: figma.code`<OverlayPanel${rp("type", type)}
      title="Item title"
      onClose={() => {}}
      footer={<>{/* Footer slot */}</>}
    >
      {/* Content slot */}
    </OverlayPanel>`,
  metadata: { nestable: true },
};
