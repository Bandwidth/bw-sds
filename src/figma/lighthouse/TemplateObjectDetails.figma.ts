// url=<FIGMA_TEMPLATES_OBJECT_DETAILS>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Templates.tsx
// component=TemplateObjectDetails

import figma from "figma";

const instance = figma.selectedInstance;
const rp = figma.helpers.react.renderProp;
const status = instance.getEnum("Property 1", {
  Provisioning: figma.helpers.react.jsxElement(
    '<StatusRegion status={<StatusBadge status="provisioning" />} />',
  ),
});

export default {
  id: "TemplateObjectDetails-5026-16779",
  imports: [
    'import { AppNav, ObjectHeader, StatusRegion, SuiteNav, TemplateObjectDetails } from "compositions";',
    'import { StatusBadge, Tabs } from "primitives";',
  ],
  example: figma.code`<TemplateObjectDetails
      suiteNav={<SuiteNav />}
      appNav={<AppNav />}
      header={<ObjectHeader />}${rp("status", status)}
      views={<Tabs>{/* Focused views */}</Tabs>}
      aside={<>{/* Side SectionCards */}</>}
    >
      {/* SectionCards */}
    </TemplateObjectDetails>`,
};
