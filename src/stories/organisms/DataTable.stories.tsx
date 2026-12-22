import type { Meta, StoryObj } from "@storybook/react";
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
};

const items = ["item-1", "item-2", "item-3", "item-4", "item-5"];

function DataTableExample({ state, skeletonRows }: StoryArgs) {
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
    >
      <TableHead>
        <DataTableColumn id="name" allowsSorting isRowHeader>
          Column header
        </DataTableColumn>
        <DataTableColumn id="value-1" allowsSorting>
          Column header
        </DataTableColumn>
        <DataTableColumn id="value-2" allowsSorting>
          Column header
        </DataTableColumn>
        <DataTableColumn id="status" allowsSorting>
          Column header
        </DataTableColumn>
        <DataTableColumn id="tags" allowsSorting>
          Column header
        </DataTableColumn>
        <TableColumn id="more" textValue="More" />
      </TableHead>
      <TableBody>
        {items.map((item) => (
          <TableRow key={item} id={item}>
            <TableCell>
              <TextLink href="#">Item name</TextLink>
            </TableCell>
            <TableCell>Value</TableCell>
            <TableCell>Value</TableCell>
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
function LinkedTableExample({ isLoading }: { isLoading?: boolean }) {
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
      selectionMode="multiple"
      sortDescriptor={sort}
      onSortChange={setSort}
    >
      <TableHead>
        <DataTableColumn id="name" allowsSorting isRowHeader>
          Column header
        </DataTableColumn>
        <DataTableColumn id="link" allowsSorting>
          Column header
        </DataTableColumn>
        <DataTableColumn id="status" allowsSorting>
          Column header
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
  args: { state: "default", skeletonRows: 5 },
  argTypes: {
    state: { control: "select", options: ["default", "loading", "linked"] },
    skeletonRows: { control: { type: "number", min: 1, max: 10 } },
  },
  render: (args) =>
    args.state === "linked" ? (
      <LinkedTableExample />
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
