import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, waitFor, within } from "@storybook/test";
import { DataTable, DataTableColumn } from "compositions";
import { IconMoreHorizontal } from "icons";
import { Flex } from "layout";
import {
  IconButton,
  LinkedIndicator,
  StatusBadge,
  TableBody,
  TableCell,
  TableColumn,
  TableHead,
  TableRow,
  TagKeyValue,
  TextLink,
} from "primitives";
import { useState } from "react";
import type { Selection, SortDescriptor } from "react-aria-components";

/**
 * Organism. A table with selection and sortable column headers inside a
 * bordered surface.
 *
 * - **Default**: collections such as numbers, orders or users.
 * - **Loading** (`isLoading`): the header stays and skeleton rows stand in
 *   for the rows.
 * - **Linked** (`isLinked`): an embedded collection on another object, where
 *   each row says whether it is linked to, or overridden from, a package.
 * - **Interactive columns** (`interactiveColumns`): a Table actions row above
 *   the table. Its More button opens the Columns menu, where a checkbox shows
 *   or hides a column and a handle moves it. The first column is locked.
 *
 * `DataTableColumn` is the header cell: it shows a Column header whose sort
 * arrow follows the table's sort.
 */
const meta: Meta<typeof DataTable> = {
  component: DataTable,
  title: "Organisms/Data Table",
  parameters: { layout: "padded" },
};
export default meta;

type StoryArgs = {
  state: "default" | "loading" | "linked";
  skeletonRows: number;
  /** Figma "Interactive columns". An array limits which columns can hide. */
  interactiveColumns?: boolean | number[];
  disableColDragging?: boolean;
  disableColHiding?: boolean;
};

const items = ["item-1", "item-2", "item-3", "item-4", "item-5"];

function DataTableExample({
  state,
  skeletonRows,
  interactiveColumns,
  disableColDragging,
  disableColHiding,
}: StoryArgs) {
  // The Columns menu lists the columns by their label, so they need one each.
  const label = (column: number) =>
    interactiveColumns ? `Column ${column}` : "Column header";
  const [sort, setSort] = useState<SortDescriptor>({
    column: "name",
    direction: "descending",
  });
  const [selected, setSelected] = useState<Selection>(
    new Set(["item-1", "item-2"]),
  );
  return (
    <DataTable
      aria-label="Items"
      selectionMode="multiple"
      selectedKeys={selected}
      onSelectionChange={setSelected}
      sortDescriptor={sort}
      onSortChange={setSort}
      isLoading={state === "loading"}
      skeleton={{ rows: skeletonRows }}
      interactiveColumns={interactiveColumns}
      disableColDragging={disableColDragging}
      disableColHiding={disableColHiding}
    >
      <TableHead>
        <DataTableColumn id="name" allowsSorting isRowHeader>
          {label(1)}
        </DataTableColumn>
        <DataTableColumn id="value-1" allowsSorting>
          {label(2)}
        </DataTableColumn>
        <DataTableColumn id="value-2" allowsSorting>
          {label(3)}
        </DataTableColumn>
        <DataTableColumn id="status" allowsSorting>
          {label(4)}
        </DataTableColumn>
        <DataTableColumn id="tags" allowsSorting>
          {label(5)}
        </DataTableColumn>
        <TableColumn id="more" textValue="More" />
      </TableHead>
      <TableBody>
        {items.map((item) => (
          <TableRow key={item} id={item}>
            <TableCell>
              <TextLink href="#">Item name</TextLink>
            </TableCell>
            <TableCell>{interactiveColumns ? "Value 2" : "Value"}</TableCell>
            <TableCell>{interactiveColumns ? "Value 3" : "Value"}</TableCell>
            <TableCell>
              <StatusBadge status="active" />
            </TableCell>
            <TableCell>
              <TagKeyValue tagKey="key" value="value" />
            </TableCell>
            <TableCell>
              <IconButton aria-label="More" size="small" variant="subtle">
                <IconMoreHorizontal />
              </IconButton>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </DataTable>
  );
}

/**
 * An embedded collection, e.g. the numbers linked to a package. The middle
 * column says where each row's setting comes from.
 */
function LinkedTableExample({
  isLoading,
  interactiveColumns,
}: {
  isLoading?: boolean;
  interactiveColumns?: boolean | number[];
}) {
  const label = (column: number) =>
    interactiveColumns ? `Column ${column}` : "Column header";
  const [sort, setSort] = useState<SortDescriptor>({
    column: "name",
    direction: "descending",
  });
  return (
    <DataTable
      aria-label="Linked items"
      isLinked
      isLoading={isLoading}
      skeleton={{ rows: 3 }}
      interactiveColumns={interactiveColumns}
      selectionMode="multiple"
      sortDescriptor={sort}
      onSortChange={setSort}
    >
      <TableHead>
        <DataTableColumn id="name" allowsSorting isRowHeader>
          {label(1)}
        </DataTableColumn>
        <DataTableColumn id="link" allowsSorting>
          {label(2)}
        </DataTableColumn>
        <DataTableColumn id="status" allowsSorting>
          {label(3)}
        </DataTableColumn>
      </TableHead>
      <TableBody>
        {(["linked", "overridden", "linked"] as const).map((link, index) => (
          <TableRow key={index} id={`row-${index}`}>
            <TableCell>
              <TextLink href="#">Item name</TextLink>
            </TableCell>
            <TableCell>
              <LinkedIndicator state={link} packageName="Package name" />
            </TableCell>
            <TableCell>
              <StatusBadge status="active" />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </DataTable>
  );
}

export const StoryDataTable: StoryObj<StoryArgs> = {
  name: "Data Table",
  args: { state: "default", skeletonRows: 5, interactiveColumns: false },
  argTypes: {
    state: { control: "select", options: ["default", "loading", "linked"] },
    skeletonRows: { control: { type: "number", min: 1, max: 10 } },
    interactiveColumns: { control: "boolean" },
  },
  render: (args) =>
    args.state === "linked" ? (
      <LinkedTableExample interactiveColumns={args.interactiveColumns} />
    ) : (
      <DataTableExample {...args} />
    ),
};

export const StoryDataTableAll: StoryObj<typeof DataTable> = {
  name: "Data Table (all states)",
  render: () => (
    <Flex direction="column" gap="1200">
      <DataTableExample state="default" skeletonRows={5} />
      <DataTableExample state="loading" skeletonRows={5} />
      <LinkedTableExample />
    </Flex>
  ),
};

export const StoryDataTableLinkedLoading: StoryObj<typeof DataTable> = {
  name: "Data Table (linked, loading)",
  render: () => <LinkedTableExample isLoading />,
};

const interactiveArgTypes = {
  state: { control: "select", options: ["default", "loading", "linked"] },
  skeletonRows: { control: { type: "number", min: 1, max: 10 } },
  interactiveColumns: { control: "object" },
  disableColDragging: { control: "boolean" },
  disableColHiding: { control: "boolean" },
} as const;
const renderInteractive = (args: StoryArgs) =>
  args.state === "linked" ? (
    <LinkedTableExample interactiveColumns={args.interactiveColumns} />
  ) : (
    <DataTableExample {...args} />
  );

/**
 * Figma "Interactive columns" on. The More button of the Table actions row
 * opens the Columns menu. Set `interactiveColumns` to an array, e.g. `[2, 3]`,
 * to limit which columns can be hidden.
 */
export const StoryDataTableInteractiveColumns: StoryObj<StoryArgs> = {
  name: "Interactive columns",
  args: {
    state: "default",
    skeletonRows: 5,
    interactiveColumns: true,
    disableColDragging: false,
    disableColHiding: false,
  },
  argTypes: interactiveArgTypes,
  render: renderInteractive,
};

/**
 * The Figma example "Interactive columns on, Columns menu open, Column 4
 * hidden" (5807:19813): the story opens the menu and clears Column 4.
 */
export const StoryDataTableColumnsMenu: StoryObj<StoryArgs> = {
  name: "Interactive columns (menu open, Column 4 hidden)",
  args: { ...StoryDataTableInteractiveColumns.args },
  argTypes: interactiveArgTypes,
  render: renderInteractive,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(
      await canvas.findByRole("button", { name: "Table actions" }),
    );
    // The menu is a popover, rendered outside the story's root.
    const body = within(canvasElement.ownerDocument.body);
    const menu = within(await body.findByRole("dialog"));
    await userEvent.click(
      await menu.findByRole("checkbox", { name: "Column 4" }),
    );
    await waitFor(() =>
      expect(
        canvas.queryByRole("columnheader", { name: /Column 4/ }),
      ).not.toBeInTheDocument(),
    );
  },
};

export const StoryDataTableInteractiveLoading: StoryObj<StoryArgs> = {
  name: "Interactive columns (loading)",
  args: { ...StoryDataTableInteractiveColumns.args, state: "loading" },
  argTypes: interactiveArgTypes,
  render: renderInteractive,
};

export const StoryDataTableInteractiveLinked: StoryObj<StoryArgs> = {
  name: "Interactive columns (linked)",
  args: { ...StoryDataTableInteractiveColumns.args, state: "linked" },
  argTypes: interactiveArgTypes,
  render: renderInteractive,
};
