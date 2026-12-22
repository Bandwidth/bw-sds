// url=<FIGMA_MOLECULES_PAGE_HEADER>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Lighthouse/Molecules.tsx
// component=PageHeader

import figma from "figma";

const instance = figma.selectedInstance;
const textOf = (layerName: string, fallback: string) => {
  const layer = instance.findInstance(layerName);
  return layer && layer.type === "INSTANCE"
    ? layer.getString("Text")
    : fallback;
};
const title = textOf("Title", "Page title");
const hasSubtitle = instance.getBoolean("Has subtitle");
const subtitle = hasSubtitle
  ? textOf("Subtitle", "Supporting text")
  : undefined;
const actions = instance.getSlot("Actions");

export default {
  id: "PageHeader",
  imports: ['import { PageHeader } from "compositions";'],
  example: figma.code`<PageHeader
  title="${title}"${
    subtitle
      ? figma.code`
  subtitle="${subtitle}"`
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
