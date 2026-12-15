// url=<FIGMA_TAGS_TAG_KEY_VALUE>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/primitives/TagKeyValue/TagKeyValue.tsx
// component=TagKeyValue

import figma from "figma";

const instance = figma.selectedInstance;
const rp = figma.helpers.react.renderProp;
const tagKey = instance.getString("Key");
const value = instance.getString("Value");
const onRemove = instance.getEnum("Removable", {
  True: figma.helpers.react.function("() => {}"),
  False: undefined,
});

export default {
  id: "TagKeyValue-5024-4943",
  imports: ['import { TagKeyValue } from "primitives";'],
  example: figma.code`<TagKeyValue${rp("tagKey", tagKey)}${rp("value", value)}${rp("onRemove", onRemove)} />`,
  metadata: { nestable: true },
};
