import type { Meta, StoryObj } from "@storybook/react";
import {
  ActionBar,
  BulkActionBar,
  DashboardGridItem,
  DashboardWidget,
  DataTable,
  DropZone,
  EmptyState,
  FormAddress,
  ListRow,
  OverlayPanel,
  PageHeader,
  SectionCard,
  Stepper,
  TableFooter,
  TemplateCatalog,
  TemplateDashboard,
  TemplateLibrary,
  TemplateObjectCollection,
  TemplateOverlay,
  TemplateTaskFlow,
  ValueField,
} from "compositions";
import {
  Button,
  ButtonGroup,
  MediaChip,
  PropertyField,
  StatusBadge,
  Tab,
  TabList,
  Tabs,
} from "primitives";
import {
  demoAppNav,
  demoFilterBar,
  demoSuiteNav,
  demoTableContent,
} from "./demo";

const meta: Meta = {
  title: "Templates/Lighthouse",
  parameters: { layout: "fullscreen" },
};
export default meta;

const shell = { suiteNav: demoSuiteNav, appNav: demoAppNav };

export const StoryObjectCollection: StoryObj<{
  state: "default" | "empty" | "loading";
}> = {
  name: "Object Collection",
  argTypes: {
    state: { control: "select", options: ["default", "empty", "loading"] },
  },
  args: { state: "default" },
  render: ({ state }) => (
    <TemplateObjectCollection
      {...shell}
      header={
        <PageHeader
          title="My numbers"
          subtitle="1,204 numbers"
          actions={<Button>Order numbers</Button>}
        />
      }
      widgets={
        <>
          <DashboardWidget type="metric" title="Active" value="1,180" />
          <DashboardWidget type="metric" title="Pending" value="24" />
        </>
      }
      filters={demoFilterBar}
      bulkActions={
        state === "default" && (
          <BulkActionBar count="2 numbers selected" onClear={() => {}}>
            <Button size="small" variant="neutral">
              Apply package
            </Button>
          </BulkActionBar>
        )
      }
      tableFooter={
        state === "default" && <TableFooter range="1 to 4 of 1,204" />
      }
    >
      {state === "empty" ? (
        <EmptyState
          heading="No numbers yet"
          subheading="Order numbers or port them in to get started."
          actions={<Button>Order numbers</Button>}
        />
      ) : (
        <DataTable
          aria-label="Numbers"
          selectionMode="multiple"
          isLoading={state === "loading"}
        >
          {demoTableContent}
        </DataTable>
      )}
    </TemplateObjectCollection>
  ),
};

export const StoryDashboard: StoryObj<{ isCustomizing: boolean }> = {
  name: "Dashboard",
  args: { isCustomizing: false },
  render: ({ isCustomizing }) => (
    <TemplateDashboard
      {...shell}
      header={
        <PageHeader
          title="Overview"
          subtitle="Status across your numbers and services"
          actions={<Button variant="neutral">Customize</Button>}
        />
      }
      customizePanel={
        isCustomizing && (
          <SectionCard title="Widget library">
            <DropZone type="widget" />
          </SectionCard>
        )
      }
    >
      <DashboardGridItem span={4}>
        <DashboardWidget
          type="metric"
          title="Active numbers"
          value="1,204"
          isCustomizing={isCustomizing}
        />
      </DashboardGridItem>
      <DashboardGridItem span={8}>
        <DashboardWidget
          type="chart"
          title="Call volume"
          subtitle="Last 30 days"
          isCustomizing={isCustomizing}
        />
      </DashboardGridItem>
      <DashboardGridItem span={12}>
        <DashboardWidget
          type="list"
          title="Recent orders"
          isCustomizing={isCustomizing}
        >
          <ListRow label="Order 1042">
            <StatusBadge status="provisioning" />
          </ListRow>
          <ListRow label="Order 1041">
            <StatusBadge status="active" />
          </ListRow>
        </DashboardWidget>
      </DashboardGridItem>
    </TemplateDashboard>
  ),
};

export const StoryTaskFlow: StoryObj<{ current: number }> = {
  name: "Task Flow",
  args: { current: 2 },
  argTypes: { current: { control: { type: "number", min: 1, max: 4 } } },
  render: ({ current }) => (
    <TemplateTaskFlow
      suiteNav={demoSuiteNav}
      header={<PageHeader title="Order numbers" subtitle="From My numbers" />}
      stepper={
        <Stepper
          steps={["Select", "Details", "Review", "Result"]}
          current={current}
        />
      }
      summary={
        <SectionCard title="Summary">
          <ValueField label="Numbers">25</ValueField>
          <ValueField label="Monthly cost">$12.50</ValueField>
        </SectionCard>
      }
      actions={
        <ActionBar
          start={<Button variant="subtle">Save draft</Button>}
          end={
            <ButtonGroup align="end">
              <Button variant="neutral">Back</Button>
              <Button>Continue</Button>
            </ButtonGroup>
          }
        />
      }
    >
      <FormAddress states={["NC", "NY", "CA"]} />
    </TemplateTaskFlow>
  ),
};

export const StoryOverlays: StoryObj<{
  type: "side-panel" | "modal" | "flyout";
}> = {
  name: "Overlays",
  argTypes: {
    type: { control: "select", options: ["side-panel", "modal", "flyout"] },
  },
  args: { type: "side-panel" },
  render: ({ type }) => (
    <TemplateObjectCollection
      {...shell}
      header={<PageHeader title="My numbers" subtitle="1,204 numbers" />}
      filters={demoFilterBar}
      overlay={
        <TemplateOverlay type={type}>
          <OverlayPanel type={type} title="+1 919 555 0142" onClose={() => {}}>
            <PropertyField label="Status">
              <StatusBadge status="active" />
            </PropertyField>
            <PropertyField label="Rate center">Raleigh, NC</PropertyField>
          </OverlayPanel>
        </TemplateOverlay>
      }
    >
      <DataTable aria-label="Numbers">{demoTableContent}</DataTable>
    </TemplateObjectCollection>
  ),
};

export const StoryLibrary: StoryObj = {
  name: "Library",
  render: () => (
    <TemplateLibrary
      {...shell}
      header={<PageHeader title="Media library" subtitle="12 files" />}
      filters={demoFilterBar}
      dropZone={<DropZone />}
      details={
        <SectionCard title="Main greeting">
          <ValueField label="Used by">3 flows</ValueField>
          <ValueField label="Uploaded">Mar 4, 2026</ValueField>
        </SectionCard>
      }
    >
      <SectionCard variant="list" title="Files">
        <ListRow
          leading={<MediaChip alias="Main greeting" meta="0:42" />}
          description="Used by 3 flows"
        />
        <ListRow
          leading={<MediaChip type="document" alias="LOA.pdf" meta="120 KB" />}
          description="Not in use"
        />
      </SectionCard>
    </TemplateLibrary>
  ),
};

export const StoryCatalog: StoryObj = {
  name: "Catalog",
  render: () => (
    <TemplateCatalog
      {...shell}
      header={
        <PageHeader title="Reports" subtitle="Run now or on a schedule" />
      }
      tabs={
        <Tabs defaultSelectedKey="catalog">
          <TabList aria-label="Views">
            <Tab id="catalog">Catalog</Tab>
            <Tab id="scheduled">Scheduled</Tab>
          </TabList>
        </Tabs>
      }
      filters={demoFilterBar}
      recent={
        <SectionCard variant="list" title="Recent runs">
          <ListRow
            label="Usage by number"
            description="Today, 9:02 AM"
            action={
              <Button size="small" variant="subtle">
                Download
              </Button>
            }
          />
        </SectionCard>
      }
    >
      <SectionCard title="Usage">
        <ListRow
          label="Usage by number"
          description="Calls and messages per number"
          action={<Button size="small">Run</Button>}
        />
        <ListRow
          label="Usage by account"
          description="Totals per sub-account"
          action={<Button size="small">Run</Button>}
        />
      </SectionCard>
    </TemplateCatalog>
  ),
};
