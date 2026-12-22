// url=<FIGMA_ORGANISMS_OBJECT_HEADER>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Organisms.tsx
// component=ObjectHeader

import figma from "figma";

const instance = figma.selectedInstance;
// The Identity slot holds the account path and the identity atoms. In code
// the path can also be passed on its own as `path`.
const identity = instance.getSlot("Identity");
const actions = instance.getSlot("Actions");
const actionsProp =
  actions && actions.length > 0 ? figma.code`actions={<>${actions}</>}` : "";

export default {
  id: "ObjectHeader",
  imports: ['import { ObjectHeader } from "compositions";'],
  example: figma.code`<ObjectHeader ${actionsProp}>
      ${identity}
    </ObjectHeader>`,
  metadata: { nestable: true },
};
