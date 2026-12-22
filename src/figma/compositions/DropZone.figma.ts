// url=<FIGMA_MOLECULES_DROP_ZONE>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Molecules.tsx
// component=DropZone

import figma from "figma";

const instance = figma.selectedInstance;
// The two types are the same zone with different content.
const type = instance.getEnum("Type", { Upload: "upload", Widget: "widget" });

const upload = figma.code`<DropZone onDrop={() => {}}>
  Drop files here, or
  <FileTrigger onSelect={() => {}}>
    <Button variant="neutral" size="small">Choose files</Button>
  </FileTrigger>
</DropZone>`;
const widget = figma.code`<DropZone onDrop={() => {}}>
  Drop a widget here, or Add widget
</DropZone>`;

export default {
  id: "DropZone",
  imports:
    type === "upload"
      ? [
          'import { DropZone } from "compositions";',
          'import { Button } from "primitives";',
          'import { FileTrigger } from "react-aria-components";',
        ]
      : ['import { DropZone } from "compositions";'],
  example: type === "upload" ? upload : widget,
  metadata: { nestable: true },
};
