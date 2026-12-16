import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
  BulkActionBar,
  DataTable,
  DataTableColumn,
  EmptyState,
  FilterBar,
  FilterDropdown,
  PageHeader,
  TableFooter,
  TemplateObjectCollection,
} from "compositions";
import {
  Button,
  ListBoxItem,
  Pagination,
  PaginationList,
  PaginationNext,
  PaginationPage,
  PaginationPrevious,
  Search,
  StatusBadge,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Tag,
} from "primitives";
import type { SortDescriptor } from "react-stately";

/**
 * Template. A list of things a customer owns: search, filter, select and act
 * on many at once. Built from `PageHeader`, `FilterBar`, `BulkActionBar`,
 * `DataTable`, `EmptyState` and `TableFooter`. Placeholder content only; real
 * content belongs on a page. The top nav and left nav are undecided, so the
 * template reserves them as empty slots (dashed outlines). The way to switch
 * views is not designed yet, so it is also an empty dashed slot above the table.
 * Column headers use `DataTableColumn` (Column header); turn on Extra column to
 * add the optional 120px column after the first.
 */
const meta: Meta<typeof TemplateObjectCollection> = {
  component: TemplateObjectCollection,
  title: "Templates/Object Collection",
  parameters: { layout: "fullscreen" },
};
export default meta;

type StoryArgs = {
  state: "default" | "empty" | "loading";
  extraColumn: boolean;
};
type Story = StoryObj<StoryArgs>;

const rows = ["Item one", "Item two", "Item three", "Item four"];

export const ObjectCollection: Story = {
  argTypes: {
    state: { control: "select", options: ["default", "empty", "loading"] },
    extraColumn: { control: "boolean" },
  },
  args: { state: "default", extraColumn: false },
  render: (args) => <ObjectCollectionExample {...args} />,
};

function ObjectCollectionExample({ state, extraColumn }: StoryArgs) {
  // The first data column starts as the active sort, as in the Figma template.
  const [sort, setSort] = useState<SortDescriptor>({
    column: "one",
    direction: "descending",
  });
  return (
    <TemplateObjectCollection
      header={
        <PageHeader
          title="Collection title"
          subtitle="Item count"
          actions={<Button>Primary action</Button>}
        />
      }
      filters={
        <FilterBar
          defaultMode="quick"
          appliedFilters={
            <Tag scheme="neutral" variant="secondary" onRemove={() => {}}>
              Filter: value
            </Tag>
          }
        >
          <Search aria-label="Search" placeholder="Search" />
          <FilterDropdown label="Filter one">
            <ListBoxItem id="a">Option A</ListBoxItem>
            <ListBoxItem id="b">Option B</ListBoxItem>
          </FilterDropdown>
          <FilterDropdown label="Filter two">
            <ListBoxItem id="a">Option A</ListBoxItem>
            <ListBoxItem id="b">Option B</ListBoxItem>
          </FilterDropdown>
        </FilterBar>
      }
      bulkActions={
        state === "default" && (
          <BulkActionBar count="2 items selected" onClear={() => {}}>
            <Button size="small" variant="neutral">
              Bulk action
            </Button>
          </BulkActionBar>
        )
      }
      tableFooter={
        state === "default" && (
          <TableFooter range="1 to 4 of 4">
            <Pagination>
              <PaginationPrevious />
              <PaginationList>
                <PaginationPage href="?page=1" current>
                  1
                </PaginationPage>
                <PaginationPage href="?page=2">2</PaginationPage>
              </PaginationList>
              <PaginationNext href="?page=2" />
            </Pagination>
          </TableFooter>
        )
      }
    >
      {state === "empty" ? (
        <EmptyState
          heading="Nothing here yet"
          subheading="Supporting text that says how to get started."
          actions={<Button>Primary action</Button>}
        />
      ) : (
        <DataTable
          aria-label="Items"
          selectionMode="multiple"
          isLoading={state === "loading"}
          loadingColumns={extraColumn ? 4 : 3}
          sortDescriptor={sort}
          onSortChange={setSort}
        >
          <TableHead>
            <DataTableColumn id="one" allowsSorting isRowHeader>
              Column header
            </DataTableColumn>
            {extraColumn && (
              <DataTableColumn id="extra" allowsSorting width={120}>
                Column header
              </DataTableColumn>
            )}
            <DataTableColumn id="two" allowsSorting>
              Column header
            </DataTableColumn>
            <DataTableColumn id="three" allowsSorting>
              Column header
            </DataTableColumn>
          </TableHead>
          <TableBody>
            {rows.map((name) => (
              <TableRow key={name} id={name}>
                <TableCell>{name}</TableCell>
                {extraColumn && <TableCell>Value</TableCell>}
                <TableCell>Value</TableCell>
                <TableCell>
                  <StatusBadge status="active" />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </DataTable>
      )}
    </TemplateObjectCollection>
  );
}
