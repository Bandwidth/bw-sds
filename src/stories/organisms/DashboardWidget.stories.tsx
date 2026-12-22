import type { Meta, StoryObj } from "@storybook/react";
import { DashboardWidget, type DashboardWidgetProps } from "compositions";
import { MenuItem, TextSmall } from "primitives";
import { Fragment, type ReactNode } from "react";

/**
 * Organism. One tile of a dashboard, or a summary above a collection.
 * `chart` and `list` hold their content as children; `metric` shows one
 * number with a label and its change. `customize` is the dashboard's edit
 * state. `isSelected` marks a widget whose filter is applied to the table
 * below it.
 */
const meta: Meta<typeof DashboardWidget> = {
  component: DashboardWidget,
  title: "Organisms/Dashboard Widget",
  parameters: { layout: "padded" },
};
export default meta;

type StoryArgs = Required<
  Pick<DashboardWidgetProps, "type" | "mode" | "isSelected">
>;

/** Stands in for a chart, table or list. Stories only. */
function Placeholder({ children }: { children: ReactNode }) {
  return (
    <div
      style={{
        alignItems: "center",
        background: "var(--sds-color-background-default-secondary)",
        borderRadius: "var(--sds-size-radius-200)",
        display: "flex",
        justifyContent: "center",
        minHeight: "10rem",
      }}
    >
      <TextSmall>{children}</TextSmall>
    </div>
  );
}

const menu = (
  <>
    <MenuItem>Refresh</MenuItem>
    <MenuItem>Change time range</MenuItem>
  </>
);

function Example({ type, mode, isSelected }: StoryArgs) {
  const width = type === "metric" ? "15rem" : "25rem";
  return (
    <div style={{ width }}>
      {type === "metric" ? (
        <DashboardWidget
          type="metric"
          mode={mode}
          isSelected={isSelected}
          title="Metric label"
          value="Value"
          change="Change vs. last period"
          onRemove={() => {}}
        />
      ) : (
        <DashboardWidget
          type={type}
          mode={mode}
          isSelected={isSelected}
          title="Widget title"
          timeRange="Time range"
          menu={menu}
          onRemove={() => {}}
        >
          <Placeholder>
            {type === "chart" ? "Chart or summary content" : "List content"}
          </Placeholder>
        </DashboardWidget>
      )}
    </div>
  );
}

export const StoryDashboardWidget: StoryObj<StoryArgs> = {
  name: "Dashboard Widget",
  args: { type: "chart", mode: "view", isSelected: false },
  argTypes: {
    type: { control: "select", options: ["chart", "list", "metric"] },
    mode: { control: "select", options: ["view", "customize"] },
    isSelected: { control: "boolean" },
  },
  render: (args) => <Example {...args} />,
};

export const StoryDashboardWidgetAll: StoryObj<typeof DashboardWidget> = {
  name: "Dashboard Widget (all types and modes)",
  render: () => (
    <div
      style={{
        alignItems: "start",
        display: "grid",
        gap: "var(--sds-size-space-600)",
        gridTemplateColumns: "repeat(3, max-content)",
      }}
    >
      {(["chart", "list", "metric"] as const).map((type) => (
        <Fragment key={type}>
          <Example type={type} mode="view" isSelected={false} />
          <Example type={type} mode="customize" isSelected={false} />
          <Example type={type} mode="view" isSelected />
        </Fragment>
      ))}
    </div>
  ),
};
