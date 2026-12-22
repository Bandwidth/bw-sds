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
let hasActions = false;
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
  // An Actions slot that holds only a spacer has nothing to pass on. The slot
  // has something when a component sits inside it; as a second way of
  // counting, the header holds more components than its title and subtitle.
  const inSlot = header.findConnectedInstances(() => true, {
    path: ["Actions"],
  });
  const texts = [titleLayer, subtitleLayer].filter(
    (layer) => layer.type === "INSTANCE" && layer.hasCodeConnect(),
  );
  const inHeader = header.findConnectedInstances(() => true);
  hasActions = inSlot.length > 0 || inHeader.length > texts.length;
}
const actionsProp =
  hasActions && actions && actions.length > 0
    ? figma.code`headerActions={<>${actions}</>}`
    : "";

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
