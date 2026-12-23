import type { Meta, StoryObj } from "@storybook/react";
import {
  BulkActionBar,
  DashboardWidget,
  DataTable,
  DataTableColumn,
  EmptyState,
  FilterBar,
  FilterPanel,
  FilterRule,
  ListRow,
  PageHeader,
  SectionCard,
  TableFooter,
  TemplateObjectCollection,
  type TemplateObjectCollectionProps,
} from "compositions";
import { IconMoreHorizontal } from "icons";
import {
  Button,
  IconButton,
  InputField,
  Pagination,
  PaginationGap,
  PaginationList,
  PaginationNext,
  PaginationPage,
  PaginationPrevious,
  SelectField,
  SelectItem,
  StatusBadge,
  StepIndicator,
  Tab,
  TabList,
  TableBody,
  TableCell,
  TableColumn,
  TableHead,
  TableRow,
  Tabs,
  TagKeyValue,
  TextLink,
} from "primitives";
import { useState } from "react";
import type { SortDescriptor } from "react-stately";
import { ShellLeftNav, ShellTopNav } from "./templateShell";

/**
 * Template. A list of things a customer owns: search, filter, select and act
 * on many at once. Built from `PageHeader`, `FilterBar`, `FilterPanel`,
 * `BulkActionBar`, `DataTable`, `EmptyState` and `TableFooter`, inside the
 * `TopNav` and `LeftNav` shell. Placeholder content only; real content belongs
 * on a page.
 *
 * The controls are the properties of the Figma template. **State** decides
 * what the content region shows; the template drops the bulk action bar and
 * the table footer in the states that have no table. The way to switch views
 * is not designed yet, so its slot holds a line of placeholder text. Figma
 * draws the widget slot empty in every state, so the stories do too; **Fill
 * widget slot** and the "widgets" story show it with three metric widgets.
 */
const meta: Meta<typeof TemplateObjectCollection> = {
  component: TemplateObjectCollection,
  title: "Templates/Object Collection",
  parameters: { layout: "fullscreen" },
};
export default meta;

type State = NonNullable<TemplateObjectCollectionProps["state"]>;
type StoryArgs = {
  state: State;
  hasTabs: boolean;
  hasWidgets: boolean;
  fillWidgetSlot: boolean;
  hasViewSwitcher: boolean;
  hasFilters: boolean;
  hasFilterPanel: boolean;
  hasSelection: boolean;
  extraColumn: boolean;
};
type Story = StoryObj<StoryArgs>;

const states: State[] = ["default", "empty", "loading", "no-results", "error"];
const rows = ["Item one", "Item two", "Item three", "Item four"];
const defaults: StoryArgs = {
  state: "default",
  hasTabs: false,
  hasWidgets: true,
  fillWidgetSlot: false,
  hasViewSwitcher: true,
  hasFilters: true,
  hasFilterPanel: true,
  hasSelection: true,
  extraColumn: false,
};

export const ObjectCollection: Story = {
  argTypes: { state: { control: "select", options: states } },
  args: defaults,
  render: (args) => <ObjectCollectionExample {...args} />,
};

export const ObjectCollectionFilterPanelClosed: Story = {
  name: "Object Collection (filter panel closed)",
  args: { ...defaults, hasFilterPanel: false },
  render: (args) => <ObjectCollectionExample {...args} />,
};
export const ObjectCollectionWidgets: Story = {
  name: "Object Collection (widgets)",
  args: { ...defaults, hasFilterPanel: false, fillWidgetSlot: true },
  render: (args) => <ObjectCollectionExample {...args} />,
};
export const ObjectCollectionEmpty: Story = {
  name: "Object Collection (empty)",
  args: { ...defaults, state: "empty" },
  render: (args) => <ObjectCollectionExample {...args} />,
};
export const ObjectCollectionLoading: Story = {
  name: "Object Collection (loading)",
  args: { ...defaults, state: "loading" },
  render: (args) => <ObjectCollectionExample {...args} />,
};
export const ObjectCollectionNoResults: Story = {
  name: "Object Collection (no results)",
  args: { ...defaults, state: "no-results" },
  render: (args) => <ObjectCollectionExample {...args} />,
};
export const ObjectCollectionError: Story = {
  name: "Object Collection (error)",
  args: { ...defaults, state: "error" },
  render: (args) => <ObjectCollectionExample {...args} />,
};

// The content of the states that have no table, as the Figma template draws
// them. Empty also offers the steps to get started.
const emptyStates = {
  empty: (
    <>
      <EmptyState
        message="No items yet"
        details="What this collection holds, and why to add the first one"
        actions={
          <>
            <Button>Primary action</Button>
            <TextLink href="#">Learn more</TextLink>
          </>
        }
      />
      <SectionCard variant="list" title="Get started">
        <ListRow
          label={
            <StepIndicator state="complete" number={1} label="Setup step" />
          }
          action={<TextLink href="#">Done</TextLink>}
        />
        <ListRow
          label={
            <StepIndicator state="current" number={2} label="Setup step" />
          }
          action={<TextLink href="#">Start</TextLink>}
        />
        <ListRow
          label={
            <StepIndicator state="upcoming" number={3} label="Setup step" />
          }
          action={<TextLink href="#">Start</TextLink>}
        />
      </SectionCard>
    </>
  ),
  "no-results": (
    <EmptyState
      message="No results"
      details="Nothing matches this search or these filters"
      actions={<Button>Clear filters</Button>}
    />
  ),
  error: (
    <EmptyState
      message="This list could not be loaded"
      details="Try again. If it keeps failing, contact support."
      actions={<Button>Try again</Button>}
    />
  ),
};

function ObjectCollectionExample({
  state,
  hasTabs,
  hasWidgets,
  fillWidgetSlot,
  hasViewSwitcher,
  hasFilters,
  hasFilterPanel,
  hasSelection,
  extraColumn,
}: StoryArgs) {
  // The first data column starts as the active sort, as in the Figma template.
  const [sort, setSort] = useState<SortDescriptor>({
    column: "one",
    direction: "descending",
  });
  return (
    <TemplateObjectCollection
      topNav={<ShellTopNav />}
      leftNav={<ShellLeftNav />}
      state={state}
      hasSelection={hasSelection}
      header={
        <PageHeader
          title="Collection title"
          subtitle="Item count"
          actions={
            <>
              <Button variant="neutral">Secondary action</Button>
              <Button>Primary action</Button>
            </>
          }
        />
      }
      tabs={
        hasTabs && (
          <Tabs defaultSelectedKey="one">
            <TabList aria-label="Object types">
              <Tab id="one">Object type</Tab>
              <Tab id="two">Object type</Tab>
              <Tab id="three">Object type</Tab>
            </TabList>
          </Tabs>
        )
      }
      widgets={
        hasWidgets &&
        (fillWidgetSlot ? (
          ["one", "two", "three"].map((key) => (
            <DashboardWidget
              key={key}
              type="metric"
              title="Metric label"
              value="Value"
              change="Change vs. last period"
              isSelected={key === "one"}
              style={{ flex: 1 }}
            />
          ))
        ) : (
          // The empty widget slot, at the height Figma draws it (89px).
          <div aria-hidden style={{ flex: 1, minHeight: "5.5625rem" }} />
        ))
      }
      viewSwitcher={hasViewSwitcher && "a way to switch views"}
      filters={
        hasFilters && (
          <FilterBar
            isFiltersOpen={hasFilterPanel}
            onOpenFilters={() => {}}
            onClear={() => {}}
            appliedFilters={
              <>
                <TagKeyValue
                  tagKey="column"
                  value="value"
                  onRemove={() => {}}
                />
                <TagKeyValue
                  tagKey="column"
                  value="value"
                  onRemove={() => {}}
                />
              </>
            }
          />
        )
      }
      filterPanel={
        hasFilterPanel && (
          <FilterPanel
            onAddFilter={() => {}}
            onAddGroup={() => {}}
            onSwitchToQuick={() => {}}
            onApply={() => {}}
          >
            <FilterRule
              label="Where"
              column={
                <SelectField aria-label="Column" placeholder="Column">
                  <SelectItem id="a">Column</SelectItem>
                </SelectField>
              }
              condition={
                <SelectField aria-label="Condition" placeholder="Condition">
                  <SelectItem id="a">is</SelectItem>
                </SelectField>
              }
              value={<InputField aria-label="Value" placeholder="Value" />}
            />
          </FilterPanel>
        )
      }
      bulkActions={
        <BulkActionBar count="2 items selected" onClear={() => {}}>
          <Button size="small" variant="neutral">
            Bulk action
          </Button>
        </BulkActionBar>
      }
      tableFooter={
        <TableFooter
          range={state === "loading" ? "Loading…" : "Range of total"}
        >
          <Pagination>
            <PaginationPrevious />
            <PaginationList>
              <PaginationPage href="?page=1" current>
                1
              </PaginationPage>
              <PaginationPage href="?page=2">2</PaginationPage>
              <PaginationPage href="?page=3">3</PaginationPage>
              <PaginationGap />
              <PaginationPage href="?page=67">67</PaginationPage>
              <PaginationPage href="?page=68">68</PaginationPage>
            </PaginationList>
            <PaginationNext href="?page=2" />
          </Pagination>
        </TableFooter>
      }
    >
      {state === "default" || state === "loading" ? (
        <DataTable
          aria-label="Items"
          selectionMode="multiple"
          defaultSelectedKeys={hasSelection ? ["Item one", "Item two"] : []}
          isLoading={state === "loading"}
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
            <TableColumn id="more" textValue="More" />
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
                <TableCell>
                  <IconButton aria-label="More" size="small" variant="subtle">
                    <IconMoreHorizontal />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </DataTable>
      ) : (
        emptyStates[state]
      )}
    </TemplateObjectCollection>
  );
}
