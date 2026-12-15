import type { Meta, StoryObj } from "@storybook/react";
import {
  DashboardWidget,
  DataTable,
  ListRow,
  ObjectHeader,
  OverlayPanel,
  SectionCard,
} from "compositions";
import {
  AccountPath,
  Button,
  ButtonGroup,
  Country,
  Identifier,
  PropertyField,
  StatusBadge,
  Tag,
} from "primitives";
import {
  demoAppNav,
  demoFilterBar,
  demoSuiteNav,
  demoTableContent,
} from "./demo";

const meta: Meta = {
  title: "Organisms/Lighthouse",
  parameters: { layout: "fullscreen" },
  decorators: [
    (Story) => (
      <div style={{ padding: 24 }}>
        <Story />
      </div>
    ),
  ],
};
export default meta;

export const StorySuiteNav: StoryObj = {
  name: "Suite Nav",
  render: () => demoSuiteNav,
};

export const StoryAppNav: StoryObj = {
  name: "App Nav",
  render: () => (
    <div style={{ display: "flex", height: 480 }}>{demoAppNav}</div>
  ),
};

export const StorySectionCard: StoryObj<typeof SectionCard> = {
  name: "Section Card",
  argTypes: { variant: { control: "select", options: ["card", "list"] } },
  args: { variant: "list", title: "Services", subtitle: "5 services" },
  render: (args) => (
    <SectionCard {...args}>
      <ListRow label="Inbound voice">
        <StatusBadge status="active" />
      </ListRow>
      <ListRow label="Messaging">
        <StatusBadge status="ready-to-activate" />
      </ListRow>
    </SectionCard>
  ),
};

export const StoryObjectHeader: StoryObj<typeof ObjectHeader> = {
  name: "Object Header",
  render: () => (
    <ObjectHeader
      path={
        <AccountPath
          levels={[{ label: "Acme Corp", href: "#" }, { label: "Acme East" }]}
        />
      }
      actions={
        <ButtonGroup align="end">
          <Button variant="neutral">Move number</Button>
          <Button>Apply package</Button>
        </ButtonGroup>
      }
    >
      <Identifier value="+1 919 555 0142" />
      <Country code="US" name="United States" showName />
      <Tag scheme="neutral" variant="secondary">
        Local
      </Tag>
    </ObjectHeader>
  ),
};

export const StoryFilterBar: StoryObj = {
  name: "Filter Bar",
  render: () => demoFilterBar,
};

export const StoryDataTable: StoryObj<typeof DataTable> = {
  name: "Data Table",
  args: { isLoading: false, selectionMode: "multiple" },
  render: (args) => (
    <DataTable aria-label="Numbers" {...args}>
      {demoTableContent}
    </DataTable>
  ),
};

export const StoryDashboardWidget: StoryObj<typeof DashboardWidget> = {
  name: "Dashboard Widget",
  argTypes: {
    type: { control: "select", options: ["chart", "list", "metric"] },
  },
  args: {
    type: "metric",
    title: "Active numbers",
    subtitle: "Last 30 days",
    value: "1,204",
    isCustomizing: false,
  },
  render: (args) => <DashboardWidget {...args} onMore={() => {}} />,
};

export const StoryOverlayPanel: StoryObj<typeof OverlayPanel> = {
  name: "Overlay Panel",
  argTypes: {
    type: { control: "select", options: ["side-panel", "modal", "flyout"] },
  },
  args: { type: "modal", title: "+1 919 555 0142" },
  render: (args) => (
    <OverlayPanel
      {...args}
      onClose={() => {}}
      footer={
        <ButtonGroup align="end">
          <Button variant="neutral">Cancel</Button>
          <Button>Open details</Button>
        </ButtonGroup>
      }
    >
      <PropertyField label="Status">
        <StatusBadge status="active" />
      </PropertyField>
      <PropertyField label="Rate center">Raleigh, NC</PropertyField>
    </OverlayPanel>
  ),
};
