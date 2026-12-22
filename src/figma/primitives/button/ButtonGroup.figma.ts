// url=<FIGMA_BUTTONS_BUTTON_GROUP>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/primitives/Button/Button.tsx
// component=ButtonGroup
// Not mapped: "Button Start": shows or hides the first button; the snippet emits the nested Button instances
// Not mapped: "Button End": shows or hides the last button; the snippet emits the nested Button instances

import figma from "figma";
const instance = figma.selectedInstance;
const rp = figma.helpers.react.renderProp;

const align = instance.getEnum("Align", {
  Start: undefined,
  Center: "center",
  End: "end",
  Justify: "justify",
  Stack: "stack",
});
const children = figma.properties.children(["Button"]);

export default {
  id: "ButtonGroup",
  imports: ['import { ButtonGroup } from "primitives";'],
  example: figma.code`<ButtonGroup
      ${rp("align", align)}
    >
      ${children}
    </ButtonGroup>`,
  metadata: { nestable: true },
};
