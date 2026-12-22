// url=<FIGMA_ORGANISMS_AI_CHAT_CODE_BLOCK>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/AI/AI.tsx
// component=AIChatCodeBlock

import figma from "figma";

const instance = figma.selectedInstance;

// The Code slot normally holds one text layer, which becomes the `code`
// string. The text layer before it is the line numbers, which AIChatCodeBlock
// works out itself. A slot holding anything else is passed as children.
const slot = instance.getSlot("Code");
const texts = instance.findLayers((node) => node.type === "TEXT");
const codeLayer = texts.length > 1 ? texts[texts.length - 1] : undefined;
const code =
  codeLayer && codeLayer.type === "TEXT"
    ? codeLayer.textContent.replace(/[`\\]|\$\{/g, (match) => `\\${match}`)
    : undefined;

export default {
  id: "AIChatCodeBlock",
  imports: ['import { AIChatCodeBlock } from "compositions";'],
  example:
    code !== undefined
      ? figma.code`<AIChatCodeBlock code={\`${code}\`} />`
      : figma.code`<AIChatCodeBlock>${slot}</AIChatCodeBlock>`,
  metadata: { nestable: true },
};
