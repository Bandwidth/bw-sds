// Select options. bw-sds lists the options as <SelectItem> children; Alloy
// takes them as data in one prop, an array of { value, label } (the map's note
// on SelectItem gives the two keys).
//
//   <SelectField label="Day">               <Select label="Day" options={[
//     <SelectItem id="mon">Monday</SelectItem>    { value: "mon", label: "Monday" },
//   </SelectField>                              ]} />
//
// The engine calls this when every child of a switched element is a SelectItem
// and the map sends that element's children to a prop.
import { Bail, literalOf, plainText } from "../engine.mjs";

export const selectOptions = {
  name: "select-options",
  asChildren(ctx, parent, children, prop) {
    const entries = children.map((item) => {
      const attributes = ctx.attributes(item);
      const id = ctx.attribute(item, "id");
      const value = id ? literalOf(id) : null;
      const label = plainText(item);
      if (attributes.length !== 1 || value === null || label === null) {
        throw new Bail(
          "each SelectItem needs a literal `id` (the value), plain text (the label) and nothing else to become an entry of `options`",
        );
      }
      return `{ value: ${JSON.stringify(value)}, label: ${JSON.stringify(label)} }`;
    });
    return `${prop}={[${entries.join(", ")}]}`;
  },
  element(ctx, element, binding) {
    throw new Bail(
      `A SelectItem is converted with the field around it, when all of that field's children are SelectItems. ${binding.row.note}`,
    );
  },
};
