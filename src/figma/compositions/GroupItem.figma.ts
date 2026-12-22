// url=<FIGMA_MOLECULES_GROUP_ITEM>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Molecules.tsx
// component=GroupItem

import figma from "figma";

const instance = figma.selectedInstance;
const titleLayer = instance.findInstance("Title");
const title =
  titleLayer && titleLayer.type === "INSTANCE"
    ? titleLayer.getString("Text")
    : "Item title";
const fields = figma.properties.children(["Property field"]);
const actionLayer = instance.findInstance("Action");
const action =
  actionLayer && actionLayer.type === "INSTANCE"
    ? actionLayer.executeTemplate().example
    : undefined;

export default {
  id: "GroupItem",
  imports: ['import { GroupItem } from "compositions";'],
  example: figma.code`<GroupItem title="${title}" action={${action}}>
  ${fields}
</GroupItem>`,
  metadata: { nestable: true },
};
