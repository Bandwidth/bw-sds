// Select options. bw-sds lists the options as <SelectItem> children; Alloy
// takes them as data in one prop, an array of { value, label } (the map's
// `structure` on SelectField gives the two keys).
//
//   <SelectField label="Day">               <Select label="Day" options={[
//     <SelectItem id="mon">Monday</SelectItem>    { value: "mon", label: "Monday" },
//   </SelectField>                              ]} />
//
// The prop the options go to comes from the map's line for `children`; the
// other props of the field follow their lines. A field fed by an `items` list
// with a render function, and a SelectItem that is more than an id and plain
// text, are left for a person.
import { Bail, literalOf, meaningfulChildren, plainText } from "../engine.mjs";

export const selectField = {
  name: "select-options",
  // Left as they are when the field around them is not converted.
  parts: ["SelectItem"],
  element(ctx, element, binding) {
    const { row } = binding;
    const target = ctx.line(row, "children")?.alloy_parts?.[0];
    if (!target || target.component !== row.alloy.export) {
      throw new Bail("the map no longer says where the options go");
    }
    const items = meaningfulChildren(element);
    if (
      !items.length ||
      !items.every((item) => ctx.exportOf(item) === "SelectItem")
    ) {
      throw new Bail(
        `only a field whose children are all SelectItems is converted. ${row.structure}`,
      );
    }
    const entries = items.map((item) => {
      const id = ctx.attribute(item, "id");
      const value = id ? literalOf(id) : null;
      const label = plainText(item);
      if (
        ctx.attributes(item).length !== 1 ||
        value === null ||
        label === null
      ) {
        throw new Bail(
          `each SelectItem needs a literal \`id\` (the value), plain text (the label) and nothing else to become an entry of \`${target.prop}\``,
        );
      }
      return `{ value: ${JSON.stringify(value)}, label: ${JSON.stringify(label)} }`;
    });
    ctx.convertElement(element, binding, {
      extra: [`${target.prop}={[${entries.join(", ")}]}`],
      dropChildren: true,
    });
    ctx.stats.childrenToProp += 1;
  },
};

export const selectItem = {
  name: "select-options",
  element(ctx, element, binding) {
    throw new Bail(
      `A SelectItem is converted with the SelectField around it, when all of that field's children are SelectItems. ${binding.row.note}`,
    );
  },
};
