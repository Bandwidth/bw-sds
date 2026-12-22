import type { Meta, StoryObj } from "@storybook/react";
import { DataTable, DataTableColumn } from "compositions";
import { IconMoreHorizontal } from "icons";
import {
  IconButton,
  InputField,
  LinkedIndicator,
  SelectField,
  SelectItem,
  Skeleton,
  StatusBadge,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TagKeyValue,
  Text,
  TextLink,
} from "primitives";

// Figma's "Table row" molecule is the TableHead and TableRow of the Table
// primitive, used inside a DataTable. These stories show each of its types.
const meta: Meta<typeof TableRow> = {
  component: TableRow,
  title: "Molecules/Table Row",
  parameters: { layout: "padded" },
};
export default meta;
type Story = StoryObj<typeof TableRow>;

const rowActions = (
  <IconButton aria-label="Row actions" variant="subtle" size="small">
    <IconMoreHorizontal />
  </IconButton>
);

/** Header, Item, Item selected and Item editing. */
export const StoryTableRow: Story = {
  name: "Table Row",
  render: () => (
    <DataTable
      aria-label="Items"
      selectionMode="multiple"
      defaultSelectedKeys={["selected"]}
    >
      <TableHead>
        <DataTableColumn isRowHeader allowsSorting>
          Column header
        </DataTableColumn>
        <DataTableColumn allowsSorting>Column header</DataTableColumn>
        <DataTableColumn allowsSorting>Column header</DataTableColumn>
        <DataTableColumn allowsSorting>Column header</DataTableColumn>
        <DataTableColumn allowsSorting>Column header</DataTableColumn>
        <DataTableColumn width={56}>
          <span hidden>Row actions</span>
        </DataTableColumn>
      </TableHead>
      <TableBody>
        <TableRow id="item">
          <TableCell>
            <TextLink href="#">Item name</TextLink>
          </TableCell>
          <TableCell>
            <Text>Value</Text>
          </TableCell>
          <TableCell>
            <Text>Value</Text>
          </TableCell>
          <TableCell>
            <StatusBadge status="active" />
          </TableCell>
          <TableCell>
            <TagKeyValue tagKey="key" value="value" />
          </TableCell>
          <TableCell>{rowActions}</TableCell>
        </TableRow>
        <TableRow id="selected">
          <TableCell>
            <TextLink href="#">Item name</TextLink>
          </TableCell>
          <TableCell>
            <Text>Value</Text>
          </TableCell>
          <TableCell>
            <Text>Value</Text>
          </TableCell>
          <TableCell>
            <StatusBadge status="active" />
          </TableCell>
          <TableCell>
            <TagKeyValue tagKey="key" value="value" />
          </TableCell>
          <TableCell>{rowActions}</TableCell>
        </TableRow>
        <TableRow id="editing">
          <TableCell>
            <InputField aria-label="Item name" defaultValue="Value" />
          </TableCell>
          <TableCell>
            <InputField aria-label="Column header" defaultValue="Value" />
          </TableCell>
          <TableCell>
            <SelectField aria-label="Column header" defaultSelectedKey="value">
              <SelectItem id="value">Value</SelectItem>
              <SelectItem id="other">Other value</SelectItem>
            </SelectField>
          </TableCell>
          <TableCell>
            <StatusBadge status="active" />
          </TableCell>
          <TableCell>
            <TagKeyValue tagKey="key" value="value" />
          </TableCell>
          <TableCell>{rowActions}</TableCell>
        </TableRow>
      </TableBody>
    </DataTable>
  ),
};

/** Loading: the DataTable draws rows of Skeletons in place of its rows. */
export const StoryTableRowLoading: Story = {
  name: "Table Row (loading)",
  render: () => (
    <DataTable aria-label="Items" isLoading skeleton={{ rows: 1 }}>
      <TableHead>
        <DataTableColumn isRowHeader>Column header</DataTableColumn>
        <DataTableColumn>Column header</DataTableColumn>
        <DataTableColumn>Column header</DataTableColumn>
      </TableHead>
      <TableBody>
        <TableRow id="loading">
          <TableCell>
            <Skeleton />
          </TableCell>
          <TableCell>
            <Skeleton />
          </TableCell>
          <TableCell>
            <Skeleton />
          </TableCell>
        </TableRow>
      </TableBody>
    </DataTable>
  ),
};

/** Linked header, Linked and Overridden. */
export const StoryTableRowLinked: Story = {
  name: "Table Row (linked)",
  render: () => (
    <DataTable aria-label="Linked items" selectionMode="multiple">
      <TableHead>
        <DataTableColumn isRowHeader allowsSorting>
          Column header
        </DataTableColumn>
        <DataTableColumn allowsSorting>Column header</DataTableColumn>
        <DataTableColumn allowsSorting>Column header</DataTableColumn>
      </TableHead>
      <TableBody>
        <TableRow id="linked">
          <TableCell>
            <TextLink href="#">Item name</TextLink>
          </TableCell>
          <TableCell>
            <LinkedIndicator state="linked" packageName="Package name" />
          </TableCell>
          <TableCell>
            <StatusBadge status="active" />
          </TableCell>
        </TableRow>
        <TableRow id="overridden">
          <TableCell>
            <TextLink href="#">Item name</TextLink>
          </TableCell>
          <TableCell>
            <LinkedIndicator state="overridden" packageName="Package name" />
          </TableCell>
          <TableCell>
            <StatusBadge status="active" />
          </TableCell>
        </TableRow>
      </TableBody>
    </DataTable>
  ),
};
