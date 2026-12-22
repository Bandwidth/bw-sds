import figma from "figma";

const component = figma.batch.component;
// The Icons page draws each icon once per size, as separate components. A
// batch entry for a size other than 16 (the default of Icon) carries `size`.
// An icon drawn as one set with a Size property is read from the instance.
const size =
  figma.batch.size ??
  (figma.batch.hasSizeVariants
    ? figma.selectedInstance.getEnum("Size", {
        "20": "20",
        "24": "24",
        "32": "32",
        "40": "40",
        "48": "48",
      })
    : undefined);

export default {
  id: component,
  imports: [`import { ${component} } from "icons";`],
  example: figma.code`<${component}
      ${size ? figma.code`size="${size}"` : ""}
    />`,
  metadata: { nestable: true },
};
