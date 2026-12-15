// url=<FIGMA_ORGANISMS_OBJECT_HEADER>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Organisms.tsx
// component=ObjectHeader

import figma from "figma";

export default {
  id: "ObjectHeader-5050-8782",
  imports: [
    'import { ObjectHeader } from "compositions";',
    'import { AccountPath } from "primitives";',
  ],
  example: figma.code`<ObjectHeader
      path={<AccountPath levels={[{ label: "Account", href: "#" }]} />}
      actions={<>{/* Actions slot */}</>}
    >
      {/* Identity slot: Identifier, Country, Tag */}
    </ObjectHeader>`,
  metadata: { nestable: true },
};
