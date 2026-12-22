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
// Only the template's own property is read. Each variant holds a whole page
// under the panel, and reading into it (even only the panel's title and
// slots) ran Figma's template runtime out of memory. The panel's content and
// footer are named instead; select the Overlay panel itself for its snippet.
export default {
  id: "TemplateOverlay",
  imports: ['import { TemplateOverlay } from "compositions";'],
  example: figma.code`<>
  {/* The page underneath, for example a TemplateObjectCollection */}
  <TemplateOverlay${type ? figma.code`\n    type="${type}"` : ""}
    title="Title"
    open={open}
    onDismiss={() => setOpen(false)}
    footer={<>{/* The panel's buttons, for example a ButtonGroup */}</>}
  >
    {/* The panel's content */}
  </TemplateOverlay>
</>`,
  metadata: { nestable: true },
};
