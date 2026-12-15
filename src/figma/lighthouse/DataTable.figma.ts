// url=<FIGMA_ORGANISMS_DATA_TABLE>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Organisms.tsx
// component=DataTable

import figma from "figma";

const instance = figma.selectedInstance;
const rp = figma.helpers.react.renderProp;
const isLoading = instance.getEnum("State", { Loading: true });

export default {
  id: "DataTable-5050-8781",
  imports: ['import { DataTable } from "compositions";'],
  example: figma.code`<DataTable aria-label="Table"${rp("isLoading", isLoading)}>
      {/* TableHead and TableBody */}
    </DataTable>`,
  metadata: { nestable: true },
};
