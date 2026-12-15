// url=<FIGMA_TEMPLATES_LIBRARY>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Templates.tsx
// component=TemplateLibrary

import figma from "figma";

export default {
  id: "TemplateLibrary-5043-7521",
  imports: [
    'import { AppNav, DropZone, FilterBar, PageHeader, SuiteNav, TemplateLibrary } from "compositions";',
  ],
  example: figma.code`<TemplateLibrary
      suiteNav={<SuiteNav />}
      appNav={<AppNav />}
      header={<PageHeader title="Library title" subtitle="Item count" />}
      filters={<FilterBar />}
      dropZone={<DropZone />}
      details={<>{/* Selected file details */}</>}
    >
      {/* File list */}
    </TemplateLibrary>`,
};
