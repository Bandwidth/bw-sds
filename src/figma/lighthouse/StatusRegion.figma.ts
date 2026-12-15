// url=<FIGMA_MOLECULES_STATUS_REGION>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Molecules.tsx
// component=StatusRegion

import figma from "figma";

export default {
  id: "StatusRegion-5048-8184",
  imports: [
    'import { StatusRegion } from "compositions";',
    'import { Button, ProgressBar, StatusBadge } from "primitives";',
  ],
  example: figma.code`<StatusRegion
      status={<StatusBadge status="provisioning" />}
      action={<Button size="small" variant="subtle">View order</Button>}
    >
      <ProgressBar aria-label="Progress" value={40}>Step 2 of 5</ProgressBar>
    </StatusRegion>`,
  metadata: { nestable: true },
};
