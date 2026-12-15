// url=<FIGMA_TEMPLATES_OBJECT_COLLECTION>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Templates.tsx
// component=TemplateObjectCollection

import figma from "figma";

const instance = figma.selectedInstance;
const table = instance.getEnum("State", {
  Default: figma.code`<DataTable aria-label="Items">{/* TableHead and TableBody */}</DataTable>`,
  Empty: figma.code`<EmptyState heading="Nothing here yet" />`,
  Loading: figma.code`<DataTable aria-label="Items" isLoading />`,
});

export default {
  id: "TemplateObjectCollection-5041-6552",
  imports: [
    'import { AppNav, BulkActionBar, DataTable, EmptyState, FilterBar, PageHeader, SuiteNav, TableFooter, TemplateObjectCollection } from "compositions";',
  ],
  example: figma.code`<TemplateObjectCollection
      suiteNav={<SuiteNav />}
      appNav={<AppNav />}
      header={<PageHeader title="Collection title" subtitle="Item count" />}
      widgets={<>{/* Widget slot */}</>}
      filters={<FilterBar />}
      bulkActions={<BulkActionBar count="Selected count" />}
      tableFooter={<TableFooter range="Range of total" />}
    >
      ${table}
    </TemplateObjectCollection>`,
};
