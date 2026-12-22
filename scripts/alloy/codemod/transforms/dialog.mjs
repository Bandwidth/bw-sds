// Dialog. bw-sds: <DialogModal> (the overlay and the open state) around a
// <Dialog> whose first child is a <DialogTitle>. Alloy: one <Modal> that takes
// the heading as a prop.
//
//   <DialogModal isOpen={open} …>           <Modal isOpen={open} … modalHeading="Refund">
//     <Dialog>                                 …
//       <DialogTitle>Refund</DialogTitle>   </Modal>
//       …
//     </Dialog>
//   </DialogModal>
//
// The props of DialogModal follow its own lines in the map: `isOpen` is a
// guess there, so it stays as written and is listed unless guesses are
// applied, and `onOpenChange` is a trap of the map (Alloy's `toggle` takes no
// argument), so it is never renamed and always listed.
// A sheet, a Dialog outside a DialogModal and a title that is not plain text
// are left for a person.
import {
  Bail,
  literalOf,
  meaningfulChildren,
  plainText,
  stringAttribute,
} from "../engine.mjs";

const whole = (ctx, node) => {
  // The node and the line break and indent after it.
  let end = node.end;
  while (ctx.text[end] === " " || ctx.text[end] === "\t") end += 1;
  if (ctx.text[end] === "\n") {
    end += 1;
    while (ctx.text[end] === " " || ctx.text[end] === "\t") end += 1;
  }
  return [node.getStart(ctx.sourceFile), end];
};

export const dialogModal = {
  name: "dialog",
  // Left as they are when the DialogModal around them is not converted.
  parts: ["Dialog", "DialogTitle"],
  element(ctx, element, binding) {
    const children = meaningfulChildren(element);
    const inner = children[0];
    if (children.length !== 1 || ctx.exportOf(inner) !== "Dialog") {
      throw new Bail(
        "only a DialogModal holding one Dialog is converted. " +
          binding.row.note,
      );
    }
    const dialogBinding = ctx.bindingOf(inner);
    const dialogRow = dialogBinding.row;
    const typeLine = ctx.line(dialogRow, "type");
    for (const attribute of ctx.attributes(inner)) {
      const name = attribute.name?.getText() ?? "{...}";
      const value = name === "type" ? literalOf(attribute) : null;
      const target = value === null ? null : typeLine?.values?.[value];
      if (name !== "type" || target !== binding.row.alloy.export) {
        throw new Bail(
          name === "type"
            ? `a Dialog of type "${value}" is not a Modal. ${dialogRow.note}`
            : `the Dialog carries \`${name}\`; move it by hand. ${dialogRow.note}`,
        );
      }
    }

    const extra = [];
    const title = meaningfulChildren(inner).find(
      (child) => ctx.exportOf(child) === "DialogTitle",
    );
    if (title) {
      const titleRow = ctx.bindingOf(title).row;
      const heading = ctx.line(titleRow, "children")?.alloy_parts?.[0]?.prop;
      const text = plainText(title);
      if (heading && text !== null && !ctx.attributes(title).length) {
        extra.push(stringAttribute(heading, text));
        const [start, end] = whole(ctx, title);
        ctx.edit(start, end, "");
        ctx.consumeRange(title.getStart(ctx.sourceFile), title.end);
        ctx.stats.childrenToProp += 1;
      }
    }

    // The Dialog's own tags go; what was inside it now sits in the Modal.
    ctx.unwrap(inner);

    ctx.convertElement(element, binding, { extra, keepChildren: true });
  },
};

const insideModal = (howTo) => ({
  name: "dialog",
  element(ctx, element, binding) {
    throw new Bail(`${howTo} ${binding.row.note}`);
  },
});

export const dialog = insideModal(
  "A Dialog is converted together with the DialogModal around it; this one has none.",
);
export const dialogTitle = insideModal(
  "A DialogTitle becomes the heading prop of the Modal when it is plain text directly inside a Dialog.",
);
