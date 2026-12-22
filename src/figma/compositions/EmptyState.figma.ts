// url=<FIGMA_MOLECULES_EMPTY_STATE>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Molecules.tsx
// component=EmptyState

import figma from "figma";

const instance = figma.selectedInstance;
// Heading and subheading are the texts of the nested Text Content Heading.
const text = instance.findInstance("Text Content Heading");
const hasText = text && text.type === "INSTANCE";
const heading = hasText ? text.getString("Heading") : "No items yet";
const subheading =
  hasText && text.getBoolean("Has Subheading")
    ? text.getString("Subheading")
    : undefined;
const actions = instance.getSlot("Actions");

export default {
  id: "EmptyState",
  imports: ['import { EmptyState } from "compositions";'],
  example: figma.code`<EmptyState
  heading="${heading}"${
    subheading
      ? figma.code`
  subheading="${subheading}"`
      : ""
  }${
    actions
      ? figma.code`
  actions={<>${actions}</>}`
      : ""
  }
/>`,
  metadata: { nestable: true },
};
