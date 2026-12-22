// url=<FIGMA_ORGANISMS_SECTION_CARD>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Organisms.tsx
// component=SectionCard

import figma from "figma";

const instance = figma.selectedInstance;
const rp = figma.helpers.react.renderProp;
const variant = instance.getEnum("Style", {
  Card: undefined,
  List: "list",
});
const hasHeader = instance.getBoolean("Has header");
const content = instance.getSlot("Content");

// The header is a nested Section header. SectionCard takes its title,
// supporting text and actions as props (title, subHeading, headerActions),
// so they are read from that instance.
const header = instance.findInstance("Section header");
let title;
let subHeading;
let actions;
if (hasHeader && header.type === "INSTANCE") {
  const titleLayer = header.findInstance("Title");
  if (titleLayer.type === "INSTANCE") {
    title = titleLayer.getString("Text");
  }
  const subtitleLayer = header.findInstance("Subtitle");
  if (header.getBoolean("Has subtitle") && subtitleLayer.type === "INSTANCE") {
    subHeading = subtitleLayer.getString("Text");
  }
  actions = header.getSlot("Actions");
}
const actionsProp =
  actions && actions.length > 0 ? figma.code`headerActions={<>${actions}</>}` : "";

export default {
  id: "SectionCard",
  imports: ['import { SectionCard } from "compositions";'],
  example: figma.code`<SectionCard
      ${rp("variant", variant)}
      ${rp("title", title)}
      ${rp("subHeading", subHeading)}
      ${actionsProp}
    >
      ${content}
    </SectionCard>`,
  metadata: { nestable: true },
};
