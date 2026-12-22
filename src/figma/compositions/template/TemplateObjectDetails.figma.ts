// url=<FIGMA_TEMPLATES_OBJECT_DETAILS>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Templates.tsx
// component=TemplateObjectDetails

import figma from "figma";

const instance = figma.selectedInstance;
const rp = figma.helpers.react.renderProp;
const status = instance.getEnum("State", {
  Default: undefined,
  Provisioning: figma.helpers.react.jsxElement(
    '<StatusRegion status={<StatusBadge status="provisioning" />} />',
  ),
  Loading: undefined,
  Error: undefined,
});

export default {
  id: "TemplateObjectDetails",
  imports: [
    'import { ObjectHeader, StatusRegion, TemplateObjectDetails } from "compositions";',
    'import { StatusBadge, Tabs } from "primitives";',
  ],
  example: figma.code`<TemplateObjectDetails
      header={<ObjectHeader />}${rp("status", status)}
      views={<Tabs>{/* Focused views */}</Tabs>}
      aside={<>{/* Right rail SectionCards */}</>}
    >
      {/* Main column SectionCards */}
    </TemplateObjectDetails>`,
  metadata: { nestable: true },
};
