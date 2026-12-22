// Card. bw-sds: one component that lays out its children. Alloy: the card is a
// shell and the content sits in a body, which has the direction.
//
//   <Card direction="horizontal">…</Card>   <Card><CardBody flexDirection="row">…</CardBody></Card>
//
// The body's name, its prop and the two values come from the map's line for
// `direction`. Everything else on the Card follows its lines as usual (most of
// it is by hand: the map has no Alloy prop for padding, align or the asset).
// A Card that carries `variant` is not converted at all: the map lists
// `Card.variant` as a trap, because Alloy's `variant` means something else.
import { Bail, literalOf, meaningfulChildren } from "../engine.mjs";

export const card = {
  name: "card",
  element(ctx, element, binding) {
    const { row } = binding;
    const line = ctx.line(row, "direction");
    const part = line?.alloy_parts?.[0];
    if (!part || part.component === row.alloy.export) {
      throw new Bail(
        "the map no longer sends `direction` to a part of the card",
      );
    }
    const skip = new Set();
    let bodyProps = "";
    const direction = ctx.attribute(element, "direction");
    if (direction) {
      const value = literalOf(direction);
      const mapped = value === null ? undefined : line.values?.[value];
      if (mapped && /^[\w-]+$/.test(mapped)) {
        // The attribute moves to the body, with the space before it.
        let start = direction.getStart(ctx.sourceFile);
        while (/\s/.test(ctx.text[start - 1])) start -= 1;
        ctx.edit(start, direction.end, "");
        skip.add("direction");
        bodyProps = ` ${part.prop}="${mapped}"`;
        ctx.stats.valuesMapped += 1;
      }
    }
    ctx.convertElement(element, binding, { skip, keepChildren: true });
    if (ctx.ts.isJsxElement(element) && meaningfulChildren(element).length) {
      const body = ctx.alloyName(row.alloy.import, part.component);
      ctx.insert(element.openingElement.end, `<${body}${bodyProps}>`);
      ctx.insert(element.closingElement.getStart(ctx.sourceFile), `</${body}>`);
    } else if (bodyProps) {
      throw new Bail(
        "a Card with a direction and no children; nothing to put in a body",
      );
    }
  },
};
