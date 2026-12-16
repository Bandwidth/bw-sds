// url=<FIGMA_TEMPLATES_OBJECT_COLLECTION>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Templates.tsx
// component=TemplateObjectCollection

import figma from "figma";

const instance = figma.selectedInstance;
const content = instance.getEnum("State", {
  Default: figma.code`<DataTable aria-label="Items">{/* TableHead and TableBody */}</DataTable>`,
  Empty: figma.code`<EmptyState heading="Nothing here yet" />`,
  Loading: figma.code`<DataTable aria-label="Items" isLoading />`,
});

export default {
  id: "TemplateObjectCollection",
  imports: [
    'import { BulkActionBar, DataTable, EmptyState, FilterBar, PageHeader, TableFooter, TemplateObjectCollection } from "compositions";',
  ],
  example: figma.code`<TemplateObjectCollection
      header={<PageHeader title="Collection title" subtitle="Item count" />}
      filters={<FilterBar defaultMode="quick" />}
      bulkActions={<BulkActionBar count="Selected count" />}
      tableFooter={<TableFooter range="Range of total" />}
    >
      ${content}
    </TemplateObjectCollection>`,
  metadata: { nestable: true },
};
