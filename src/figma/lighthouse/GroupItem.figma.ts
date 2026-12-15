// url=<FIGMA_MOLECULES_GROUP_ITEM>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Molecules.tsx
// component=GroupItem

import figma from "figma";

export default {
  id: "GroupItem-5048-8332",
  imports: [
    'import { GroupItem } from "compositions";',
    'import { Button } from "primitives";',
  ],
  example: figma.code`<GroupItem title="Group name" action={<Button size="small" variant="subtle">Open</Button>}>
      {/* PropertyFields */}
    </GroupItem>`,
  metadata: { nestable: true },
};
