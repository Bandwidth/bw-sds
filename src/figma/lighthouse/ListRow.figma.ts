// url=<FIGMA_MOLECULES_LIST_ROW>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Molecules.tsx
// component=ListRow

import figma from "figma";

const instance = figma.selectedInstance;
const content = instance.getEnum("Type", {
  "Status action": figma.code`<ListRow label="Label" action={<Button size="small" variant="subtle">Action</Button>}>
      <StatusBadge status="active" />
    </ListRow>`,
  Relationship: figma.code`<ListRow label="Label" action={<Button size="small" variant="subtle">Change</Button>}>
      <LinkedIndicator state="linked" packageName="Package" />
    </ListRow>`,
  Selectable: figma.code`<ListRow leading={<Checkbox aria-label="Select" />} label="Label" description="Supporting text" />`,
  "Failed item": figma.code`<ListRow label="Label" description="Why it failed" action={<Button size="small" variant="subtle">Retry</Button>}>
      <StatusBadge status="failed" />
    </ListRow>`,
  Media: figma.code`<ListRow leading={<MediaChip alias="File alias" meta="0:42" />} description="Used by" action={<Button size="small" variant="subtle">Replace</Button>} />`,
  Run: figma.code`<ListRow label="Label" description="Supporting text" action={<Button size="small">Run</Button>} />`,
  Notification: figma.code`<ListRow label="Label" description="When it happened" />`,
  "Setup step": figma.code`<ListRow leading={<StepIndicator state="current" number={1} label="Step" />} description="What to do" action={<Button size="small">Start</Button>} />`,
});

export default {
  id: "ListRow-5049-8343",
  imports: [
    'import { ListRow } from "compositions";',
    'import { Button, Checkbox, LinkedIndicator, MediaChip, StatusBadge, StepIndicator } from "primitives";',
  ],
  example: figma.code`${content}`,
  metadata: { nestable: true },
};
