import type { Meta, StoryObj } from "@storybook/react";
import {
  Card,
  DashboardGridItem,
  DashboardWidget,
  DropZone,
  OverlayPanel,
  PageHeader,
  TemplateDashboard,
  type DashboardGridItemProps,
  type TemplateDashboardProps,
} from "compositions";
import { IconInfo, IconPlus } from "icons";
import {
  Button,
  ButtonGroup,
  MenuItem,
  Notification,
  Search,
  SelectField,
  SelectItem,
  Text,
  TextContentHeading,
  TextStrong,
} from "primitives";
import { Placeholder, ShellLeftNav, ShellTopNav } from "./templateShell";

/**
 * Template. A page of widgets on a grid of 12 columns that the customer can
 * rearrange. Built from `PageHeader`, `DashboardWidget` in `DashboardGridItem`
 * cells, and, while customizing, a `Notification`, a `DropZone` and the widget
 * library in an `OverlayPanel` docked beside the grid. Placeholder content
 * only; real content belongs on a page.
 */
const meta: Meta<typeof TemplateDashboard> = {
  component: TemplateDashboard,
  title: "Templates/Dashboard",
  parameters: { layout: "fullscreen" },
};
export default meta;

type State = NonNullable<TemplateDashboardProps["state"]>;
type Story = StoryObj<{ state: State }>;

export const Dashboard: Story = {
  argTypes: {
    state: {
      control: "select",
      options: ["view", "customize", "loading", "empty"],
    },
  },
  args: { state: "view" },
  render: ({ state }) => <DashboardExample state={state} />,
};
export const DashboardCustomize: Story = {
  name: "Dashboard (customize)",
  args: { state: "customize" },
  render: ({ state }) => <DashboardExample state={state} />,
};

/**
 * The data is on its way. Every widget takes the template's state: skeletons
 * in place of its content. The header stays as it is.
 */
export const DashboardLoading: Story = {
  name: "Dashboard (loading)",
  args: { state: "loading" },
  render: ({ state }) => <DashboardExample state={state} />,
};
/**
 * There is no data yet. Every widget says so, and what will appear there.
 */
export const DashboardEmpty: Story = {
  name: "Dashboard (empty)",
  args: { state: "empty" },
  render: ({ state }) => <DashboardExample state={state} />,
};

// The rows of the Figma template: 4 metrics, 8 + 4, 4 + 4 + 4, then 12.
const widgets: {
  size: NonNullable<DashboardGridItemProps["size"]>;
  type: "metric" | "chart" | "list";
}[] = [
  { size: 3, type: "metric" },
  { size: 3, type: "metric" },
  { size: 3, type: "metric" },
  { size: 3, type: "metric" },
  { size: 8, type: "chart" },
  { size: 4, type: "list" },
  { size: 4, type: "chart" },
  { size: 4, type: "chart" },
  { size: 4, type: "chart" },
  { size: 12, type: "list" },
];

const menu = (
  <>
    <MenuItem>Refresh</MenuItem>
    <MenuItem>Change time range</MenuItem>
  </>
);

function DashboardExample({ state }: { state: State }) {
  const isCustomizing = state === "customize";
  const mode = isCustomizing ? "customize" : "view";
  return (
    <TemplateDashboard
      topNav={<ShellTopNav />}
      leftNav={<ShellLeftNav />}
      state={state}
      header={
        <PageHeader
          title="Dashboard title"
          subtitle={
            isCustomizing
              ? "Customizing"
              : "Dashboard description or last updated"
          }
          actions={
            isCustomizing ? (
              <ButtonGroup align="end">
                <Button variant="neutral" size="small">
                  <IconPlus />
                  Add widget
                </Button>
                <Button variant="subtle" size="small">
                  Cancel
                </Button>
                <Button size="small">Done</Button>
              </ButtonGroup>
            ) : (
              <>
                <div style={{ flex: "none", width: "12.5rem" }}>
                  <SelectField aria-label="Dashboard" placeholder="Dashboard">
                    <SelectItem id="a">Dashboard</SelectItem>
                  </SelectField>
                </div>
                <div style={{ flex: "none", width: "10rem" }}>
                  <SelectField aria-label="Time range" placeholder="Time range">
                    <SelectItem id="a">Time range</SelectItem>
                  </SelectField>
                </div>
                <Button variant="neutral">Customize</Button>
              </>
            )
          }
        />
      }
      notification={
        isCustomizing && (
          <Notification variant="message" icon={<IconInfo size="20" />}>
            <TextStrong>Customize mode</TextStrong>
            <Text>
              Drag widgets to reorder, remove the ones you do not need, or add
              more from the library. Changes apply to your view only.
            </Text>
          </Notification>
        )
      }
      customizePanel={
        <OverlayPanel type="side-panel" heading="Widget library">
          <SelectField label="Start from a template" placeholder="Template">
            <SelectItem id="a">Template</SelectItem>
          </SelectField>
          <Search aria-label="Search widgets" placeholder="Search widgets" />
          {["one", "two", "three", "four"].map((key) => (
            <Card
              key={key}
              asset={<IconInfo size="32" />}
              direction="horizontal"
              padding="600"
              variant="stroke"
            >
              <TextContentHeading
                heading="Widget name"
                subheading="What this widget shows"
              />
            </Card>
          ))}
        </OverlayPanel>
      }
    >
      {widgets.map(({ size, type }, index) => (
        <DashboardGridItem key={index} size={size}>
          {type === "metric" ? (
            <DashboardWidget
              type="metric"
              mode={mode}
              title="Metric label"
              value="Value"
              change="Change vs. last period"
              details="Nothing for this period yet"
              onRemove={() => {}}
            />
          ) : (
            <DashboardWidget
              type={type}
              mode={mode}
              title="Widget title"
              timeRange="Time range"
              details="Say what will appear here, and when"
              menu={menu}
              onRemove={() => {}}
            >
              <Placeholder minHeight={type === "chart" ? "10rem" : "12.5rem"}>
                {type === "chart" ? "Chart or summary content" : "List content"}
              </Placeholder>
            </DashboardWidget>
          )}
        </DashboardGridItem>
      ))}
      {isCustomizing && (
        <DashboardGridItem size={12}>
          <DropZone>Drop a widget here, or Add widget</DropZone>
        </DashboardGridItem>
      )}
    </TemplateDashboard>
  );
}
