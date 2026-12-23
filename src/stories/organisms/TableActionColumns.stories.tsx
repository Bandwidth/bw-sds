import type { Meta, StoryObj } from "@storybook/react";
import {
  TableActionColumns,
  TableColumnsContext,
  type TableColumnConf,
  type TableColumnsContextValue,
} from "compositions";
import { useState } from "react";

/**
 * Organism. The Columns menu of a Data table with interactive columns: one
 * row per column, with a drag handle to move it and a checkbox to show or
 * hide it. A locked column has a disabled checkbox and no handle.
 *
 * In an app the DataTable provides the columns and renders this menu in the
 * popover of its Table actions button (`<DataTable interactiveColumns>`).
 * Here a decorator stands in for the table.
 *
 * Keyboard: Up and Down move between the columns; Right and Left reach a
 * column's handle and checkbox. Enter on a handle picks the column up, Up
 * and Down choose its new place, Enter drops it and Escape cancels.
 */
const meta: Meta<typeof TableActionColumns> = {
  component: TableActionColumns,
  title: "Organisms/Table Action Columns",
  parameters: { layout: "centered" },
  argTypes: {
    interactiveColumns: { control: "object" },
    disableColDragging: { control: "boolean" },
    disableColHiding: { control: "boolean" },
  },
  args: {
    interactiveColumns: true,
    disableColDragging: false,
    disableColHiding: false,
  },
  decorators: [
    (Story) => {
      // As drawn: five columns, Column 1 locked, Column 4 hidden.
      const [tableColumns, setColumns] = useState<TableColumnConf[]>(() =>
        [1, 2, 3, 4, 5].map((column) => ({
          index: column - 1,
          label: `Column ${column}`,
          hidden: column === 4,
          locked: column === 1,
          order: column,
        })),
      );
      const setTableColumns: TableColumnsContextValue["setTableColumns"] = (
        update,
      ) => setColumns(update);
      return (
        <TableColumnsContext.Provider value={{ tableColumns, setTableColumns }}>
          <Story />
        </TableColumnsContext.Provider>
      );
    },
  ],
};
export default meta;
type Story = StoryObj<typeof TableActionColumns>;

export const StoryTableActionColumns: Story = {
  name: "Table Action Columns",
};

/** Only the columns with index 1 and 2 (Column 2 and 3) can be hidden. */
export const StoryTableActionColumnsLimited: Story = {
  name: "Table Action Columns (hiding limited to two columns)",
  args: { interactiveColumns: [1, 2] },
};

export const StoryTableActionColumnsNoDragging: Story = {
  name: "Table Action Columns (no dragging)",
  args: { disableColDragging: true },
};

export const StoryTableActionColumnsNoHiding: Story = {
  name: "Table Action Columns (no hiding)",
  args: { disableColHiding: true },
};
