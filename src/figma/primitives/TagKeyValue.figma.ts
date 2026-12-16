// url=<FIGMA_ATOMS_TAG_KEY_VALUE>
// source=https://github.com/figma/sds/blob/main/src/ui/primitives/TagKeyValue/TagKeyValue.tsx
// component=TagKeyValue

import figma from "figma";

const instance = figma.selectedInstance;
const tagKey = instance.getString("Key");
const value = instance.getString("Value");
const removable = instance.getEnum("Removable", { True: true, False: false });

export default {
  id: "TagKeyValue",
  imports: ['import { TagKeyValue } from "primitives";'],
  example: removable
    ? figma.code`<TagKeyValue tagKey="${tagKey}" value="${value}" onRemove={() => {}} />`
    : figma.code`<TagKeyValue tagKey="${tagKey}" value="${value}" />`,
  metadata: { nestable: true },
};
