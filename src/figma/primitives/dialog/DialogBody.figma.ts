// url=<FIGMA_DIALOG_DIALOG_BODY>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/primitives/Dialog/Dialog.tsx
// component=Dialog
// Not mapped: "Slot": content slot of the Card type; the snippet builds the content from the Heading and Body text properties and the nested Button Group instead of getSlot
// Not mapped: "Slot 2": content slot of the Sheet type; the snippet builds the content from the Heading and Body text properties and the nested Button Group instead of getSlot

import figma from "figma"

const instance = figma.selectedInstance
const type = instance.getEnum("Type", {
  Card: "card",
  Sheet: "sheet",
})
const body = instance.getString("Body")
const heading = instance.getString("Heading")
const buttons = figma.properties.children(["Button Group"])
const close = instance.getBoolean("Dismissible", {
  true: figma.code`<DialogClose onPress={() => {}} />`,
  false: undefined,
})

export default {
  id: "Dialog",
  imports: [
    'import { Dialog, DialogBody, DialogClose, DialogTitle } from "primitives";',
    'import { Button } from "primitives";',
  ],
  example: figma.code`<Dialog type="${type}">
      ${close ? close : ""}
      <DialogTitle>${heading}</DialogTitle>
      <DialogBody>${body}</DialogBody>
      ${buttons}
    </Dialog>`,
  metadata: { nestable: true },
}
