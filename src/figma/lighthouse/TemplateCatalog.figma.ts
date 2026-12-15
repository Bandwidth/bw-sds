// url=<FIGMA_TEMPLATES_CATALOG>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Templates.tsx
// component=TemplateCatalog

import figma from "figma";

export default {
  id: "TemplateCatalog-5043-7789",
  imports: [
    'import { AppNav, FilterBar, PageHeader, SectionCard, SuiteNav, TemplateCatalog } from "compositions";',
    'import { Tabs } from "primitives";',
  ],
  example: figma.code`<TemplateCatalog
      suiteNav={<SuiteNav />}
      appNav={<AppNav />}
      header={<PageHeader title="Catalog title" subtitle="What this catalog offers" />}
      tabs={<Tabs>{/* Catalog, Scheduled */}</Tabs>}
      filters={<FilterBar />}
      recent={<SectionCard variant="list" title="Recent runs" />}
    >
      {/* Category groups */}
    </TemplateCatalog>`,
};
