// url=<FIGMA_MOLECULES_LIST_ROW>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Molecules.tsx
// component=ListRow

import figma from "figma";

const instance = figma.selectedInstance;
// Every type is the same row; the type only decides what sits in its slots.
const type = instance.getEnum("Type", {
  "Status action": "status-action",
  Relationship: "relationship",
  Selectable: "selectable",
  "Failed item": "failed-item",
  Media: "media",
  Run: "run",
  Notification: "notification",
  "Setup step": "setup-step",
});
// The example of a nested layer, e.g. its StatusBadge or Button.
const exampleOf = (layerName: string) => {
  const layer = instance.findInstance(layerName);
  return layer && layer.type === "INSTANCE"
    ? layer.executeTemplate().example
    : undefined;
};
// The text of a nested text layer.
const textOf = (layerName: string, fallback: string) => {
  const layer = instance.findInstance(layerName);
  return layer && layer.type === "INSTANCE"
    ? layer.getString("Text")
    : fallback;
};

const examples = {
  "status-action": figma.code`<ListRow label="${textOf("Label", "Row label")}" action={${exampleOf("Button")}}>
  ${exampleOf("Status badge")}
</ListRow>`,
  relationship: figma.code`<ListRow fill="content" label={${exampleOf("Label")}} action={${exampleOf("Button")}}>
  ${exampleOf("Linked indicator")}
</ListRow>`,
  selectable: figma.code`<ListRow leading={${exampleOf("Checkbox Field")}} label="${textOf("Label", "Result item")}">
  ${exampleOf("Attribute 1")}
  ${exampleOf("Attribute 2")}
</ListRow>`,
  "failed-item": figma.code`<ListRow fill="content" label="${textOf("Label", "Item")}" action={${exampleOf("Button")}}>
  ${exampleOf("Status badge")}
  ${exampleOf("Reason")}
</ListRow>`,
  media: figma.code`<ListRow leading={${exampleOf("Media chip")}} action={${exampleOf("Icon Button")}}>
  ${exampleOf("Used in")}
  ${exampleOf("Uploaded")}
</ListRow>`,
  run: figma.code`<ListRow label="${textOf("Label", "Item name")}" action={${exampleOf("Icon Button")}}>
  ${exampleOf("Scope")}
  ${exampleOf("Meta")}
  ${exampleOf("Tag")}
</ListRow>`,
  notification: figma.code`<ListRow label={${exampleOf("Title")}} description="${textOf("Detail", "Detail or time")}">
  ${exampleOf("Status badge")}
</ListRow>`,
  "setup-step": figma.code`<ListRow label={${exampleOf("Step indicator")}} action={${exampleOf("Action")}} />`,
};

export default {
  id: "ListRow",
  imports: ['import { ListRow } from "compositions";'],
  example: examples[type as keyof typeof examples],
  metadata: { nestable: true },
};
