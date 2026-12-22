// url=<FIGMA_MOLECULES_TABLE_ROW>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/primitives/Table/Table.tsx
// component=TableRow

import figma from "figma";

const instance = figma.selectedInstance;
// A Figma table row is one of three things in code: the TableHead of a
// DataTable, a TableRow in its TableBody, or a row of Skeletons while loading.
const type = instance.getEnum("Type", {
  Header: "header",
  Item: "item",
  "Item selected": "item-selected",
  Loading: "loading",
  "Linked header": "linked-header",
  Linked: "linked",
  Overridden: "linked",
  "Item editing": "item-editing",
});
const extraColumn = instance.getBoolean("Extra column");
const saveAndCancel = instance.getBoolean("Has save and cancel");

const exampleOf = (layerName: string) => {
  const layer = instance.findInstance(layerName);
  return layer && layer.type === "INSTANCE"
    ? layer.executeTemplate().example
    : undefined;
};
const cell = (content: unknown) =>
  figma.code`
  <TableCell>${content as string}</TableCell>`;
const extraHeader = extraColumn
  ? `
  <DataTableColumn width={120}>Column header</DataTableColumn>`
  : "";
const rowActions = saveAndCancel
  ? figma.code`${exampleOf("Save row")}${exampleOf("Cancel row")}`
  : "";

const examples = {
  header: figma.code`<TableHead>
  <DataTableColumn isRowHeader allowsSorting>Column header</DataTableColumn>${extraHeader}
  <DataTableColumn allowsSorting>Column header</DataTableColumn>
  <DataTableColumn allowsSorting>Column header</DataTableColumn>
  <DataTableColumn allowsSorting>Column header</DataTableColumn>
  <DataTableColumn allowsSorting>Column header</DataTableColumn>
  <DataTableColumn>{/* Row actions */}</DataTableColumn>
</TableHead>`,
  "linked-header": figma.code`<TableHead>
  <DataTableColumn isRowHeader allowsSorting>Column header</DataTableColumn>
  <DataTableColumn allowsSorting>Column header</DataTableColumn>
  <DataTableColumn allowsSorting>Column header</DataTableColumn>
</TableHead>`,
  item: figma.code`<TableRow id="item">${cell(exampleOf("Name"))}${extraColumn ? cell(exampleOf("Value")) : ""}${cell(exampleOf("Value"))}${cell(exampleOf("Value"))}${cell(exampleOf("Status badge"))}${cell(exampleOf("Tag key:value"))}${cell(exampleOf("Icon Button"))}
</TableRow>`,
  // A selected row is the same row: the table selects it with selectedKeys.
  "item-selected": figma.code`<TableRow id="item">${cell(exampleOf("Name"))}${extraColumn ? cell(exampleOf("Value")) : ""}${cell(exampleOf("Value"))}${cell(exampleOf("Value"))}${cell(exampleOf("Status badge"))}${cell(exampleOf("Tag key:value"))}${cell(exampleOf("Icon Button"))}
</TableRow>`,
  // Edits save as you go; the save and cancel buttons are an option.
  "item-editing": figma.code`<TableRow id="item">${cell(exampleOf("Input Field"))}${extraColumn ? cell(exampleOf("Input Field")) : ""}${cell(exampleOf("Input Field"))}${cell(exampleOf("Select Field"))}${cell(exampleOf("Status badge"))}${cell(exampleOf("Tag key:value"))}${cell(figma.code`${rowActions}${exampleOf("Icon Button")}`)}
</TableRow>`,
  linked: figma.code`<TableRow id="item">${cell(exampleOf("Name"))}${cell(exampleOf("Linked indicator"))}${cell(exampleOf("Status badge"))}
</TableRow>`,
  loading: figma.code`<TableRow id="loading">${cell(exampleOf("Skeleton"))}${extraColumn ? cell(exampleOf("Skeleton")) : ""}${cell(exampleOf("Skeleton"))}${cell(exampleOf("Skeleton"))}${cell(exampleOf("Skeleton"))}${cell(exampleOf("Skeleton"))}
</TableRow>`,
};
const isHead = type === "header" || type === "linked-header";
// An Icon Button's snippet brings its own import, but not the import of the
// icon inside it (imports are taken one level down only), so the row names
// the icons of its buttons itself.
const iconImports: string[] = [];
for (const layerName of ["Icon Button", "Save row", "Cancel row"]) {
  const button = instance.findInstance(layerName);
  if (button.type !== "INSTANCE" || button.codeConnectId() !== "IconButton") {
    continue;
  }
  const icon = button.getInstanceSwap("Icon");
  const name = icon && icon.type === "INSTANCE" ? icon.codeConnectId() : null;
  const line = "import { " + name + ' } from "icons";';
  if (name && !iconImports.includes(line)) iconImports.push(line);
}

export default {
  id: "TableRow",
  imports: [
    isHead
      ? 'import { DataTableColumn } from "compositions";'
      : 'import { TableCell, TableRow } from "primitives";',
    ...(isHead ? ['import { TableHead } from "primitives";'] : iconImports),
  ],
  example: examples[type as keyof typeof examples],
  metadata: { nestable: true },
};
