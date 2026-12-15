import type { Meta, StoryObj } from "@storybook/react";
import {
  ActionBar,
  AppSuite,
  BulkActionBar,
  DropZone,
  EmptyState,
  FilterDropdown,
  FormAddress,
  GroupItem,
  ListRow,
  PageHeader,
  SectionHeader,
  StatusRegion,
  Stepper,
  TableFooter,
  ValueField,
} from "compositions";
import { IconHash, IconShield } from "icons";
import {
  Button,
  ButtonGroup,
  ListBoxItem,
  MediaChip,
  NavigationButton,
  Pagination,
  PaginationList,
  PaginationNext,
  PaginationPage,
  PaginationPrevious,
  ProgressBar,
  PropertyField,
  StatusBadge,
} from "primitives";

const meta: Meta = {
  title: "Molecules/Lighthouse",
  decorators: [
    (Story) => (
      <div style={{ padding: 24 }}>
        <Story />
      </div>
    ),
  ],
};
export default meta;

export const StoryPageHeader: StoryObj<typeof PageHeader> = {
  name: "Page Header",
  args: { title: "My numbers", subtitle: "1,204 numbers" },
  render: (args) => (
    <PageHeader
      {...args}
      actions={
        <ButtonGroup align="end">
          <Button variant="neutral">Export</Button>
          <Button>Order numbers</Button>
        </ButtonGroup>
      }
    />
  ),
};

export const StorySectionHeader: StoryObj<typeof SectionHeader> = {
  name: "Section Header",
  args: { title: "Services", subtitle: "What this number can do" },
  render: (args) => (
    <SectionHeader
      {...args}
      actions={
        <Button size="small" variant="subtle">
          Edit
        </Button>
      }
    />
  ),
};

export const StoryValueField: StoryObj<typeof ValueField> = {
  name: "Field",
  args: { label: "Rate center", children: "Raleigh, NC" },
  render: (args) => <ValueField {...args} />,
};

export const StoryBulkActionBar: StoryObj<typeof BulkActionBar> = {
  name: "Bulk Action Bar",
  args: { count: "25 numbers selected" },
  render: (args) => (
    <BulkActionBar {...args} onClear={() => {}}>
      <Button size="small" variant="neutral">
        Apply package
      </Button>
      <Button size="small" variant="neutral">
        Edit tags
      </Button>
    </BulkActionBar>
  ),
};

export const StoryTableFooter: StoryObj<typeof TableFooter> = {
  name: "Table Footer",
  args: { range: "1 to 25 of 1,204" },
  render: (args) => (
    <TableFooter {...args}>
      <Pagination>
        <PaginationPrevious href="#" />
        <PaginationList>
          <PaginationPage href="#" current>
            1
          </PaginationPage>
          <PaginationPage href="#">2</PaginationPage>
          <PaginationPage href="#">3</PaginationPage>
        </PaginationList>
        <PaginationNext href="#" />
      </Pagination>
    </TableFooter>
  ),
};

export const StoryStatusRegion: StoryObj<typeof StatusRegion> = {
  name: "Status Region",
  render: () => (
    <StatusRegion
      status={<StatusBadge status="provisioning" />}
      action={
        <Button size="small" variant="subtle">
          View order
        </Button>
      }
    >
      <ProgressBar aria-label="Provisioning" value={40}>
        Step 2 of 5
      </ProgressBar>
    </StatusRegion>
  ),
};

export const StoryDropZone: StoryObj<typeof DropZone> = {
  name: "Drop Zone",
  argTypes: { type: { control: "select", options: ["upload", "widget"] } },
  args: { type: "upload" },
  render: (args) => <DropZone {...args} />,
};

export const StoryStepper: StoryObj<typeof Stepper> = {
  name: "Stepper",
  args: { steps: ["Select", "Details", "Review", "Result"], current: 2 },
  render: (args) => <Stepper {...args} />,
};

export const StoryActionBar: StoryObj<typeof ActionBar> = {
  name: "Action Bar",
  render: () => (
    <ActionBar
      start={<Button variant="subtle">Save draft</Button>}
      end={
        <ButtonGroup align="end">
          <Button variant="neutral">Back</Button>
          <Button>Continue</Button>
        </ButtonGroup>
      }
    />
  ),
};

export const StoryEmptyState: StoryObj<typeof EmptyState> = {
  name: "Empty State",
  args: {
    heading: "No numbers yet",
    subheading: "Order numbers or port them in to get started.",
  },
  render: (args) => (
    <EmptyState {...args} actions={<Button>Order numbers</Button>} />
  ),
};

export const StoryGroupItem: StoryObj<typeof GroupItem> = {
  name: "Group Item",
  args: { title: "Acme East" },
  render: (args) => (
    <GroupItem
      {...args}
      action={
        <Button size="small" variant="subtle">
          Open
        </Button>
      }
    >
      <PropertyField label="Numbers">412</PropertyField>
      <PropertyField label="Locations">3</PropertyField>
    </GroupItem>
  ),
};

export const StoryListRow: StoryObj<typeof ListRow> = {
  name: "List Row",
  render: () => (
    <div role="list">
      <ListRow
        label="Inbound voice"
        action={
          <Button size="small" variant="subtle">
            Configure
          </Button>
        }
      >
        <StatusBadge status="active" />
      </ListRow>
      <ListRow
        leading={<MediaChip alias="Main greeting" meta="0:42" />}
        description="Used by 3 flows"
        action={
          <Button size="small" variant="subtle">
            Replace
          </Button>
        }
      />
    </div>
  ),
};

export const StoryFilterDropdown: StoryObj = {
  name: "Filter Dropdown",
  render: () => (
    <FilterDropdown label="Status">
      <ListBoxItem id="active">Active</ListBoxItem>
      <ListBoxItem id="pending">Pending</ListBoxItem>
      <ListBoxItem id="failed">Failed</ListBoxItem>
    </FilterDropdown>
  ),
};

export const StoryAppSuite: StoryObj<typeof AppSuite> = {
  name: "App Suite",
  render: () => (
    <AppSuite>
      <NavigationButton href="#" icon={<IconHash />}>
        Provisioning
      </NavigationButton>
      <NavigationButton href="#" icon={<IconShield />}>
        Admin
      </NavigationButton>
    </AppSuite>
  ),
};

export const StoryFormAddress: StoryObj<typeof FormAddress> = {
  name: "Form Address",
  args: { states: ["NC", "NY", "CA"] },
  render: (args) => <FormAddress {...args} />,
};
