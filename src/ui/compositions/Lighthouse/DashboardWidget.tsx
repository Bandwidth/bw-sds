/**
 * BUILT FROM FIGMA: NEEDS DESIGN REVIEW
 * Lighthouse organism built from the Atomic page of the bw-sds Figma file
 * (Organisms section). The export names its Figma component.
 */
import clsx from "clsx";
import { IconMoreHorizontal, IconMove, IconX } from "icons";
import {
  IconButton,
  type IconButtonProps,
  Menu,
  MenuPopover,
  MenuTrigger,
  TextHeading,
  TextSmall,
  TextStrong,
} from "primitives";
import { ComponentPropsWithoutRef, ReactNode, useId } from "react";
import "./dashboardWidget.css";

/**
 * Figma: "Dashboard widget" (5045:7954). One tile of a dashboard, or a
 * summary above a collection.
 *
 * - `chart` and `list` show a title, a time range and their content: a chart,
 *   a table or a list, passed as children. There is no chart component; the
 *   chart is whatever the page renders there.
 * - `metric` shows one number with a label and its change.
 *
 * `mode="customize"` is the dashboard's edit state: a dashed outline, a drag
 * handle and a remove button in place of the more menu. `isSelected` marks a
 * widget whose filter is applied to the table below it.
 */
export type DashboardWidgetProps = Omit<
  ComponentPropsWithoutRef<"section">,
  "title"
> & {
  type?: "chart" | "list" | "metric";
  mode?: "view" | "customize";
  isSelected?: boolean;
  /** The widget title, or the label of a metric. */
  title: ReactNode;
  /** Chart and list: the period the widget covers, under the title. */
  timeRange?: ReactNode;
  /** Metric: the number. */
  value?: ReactNode;
  /** Metric: the change against the last period. */
  change?: ReactNode;
  /** Chart and list: the Content slot. */
  children?: ReactNode;
  /** View mode: MenuItems for the more menu. The button shows when set. */
  menu?: ReactNode;
  moreLabel?: string;
  /** Customize mode: called when the remove button is pressed. */
  onRemove?: () => void;
  removeLabel?: string;
  /** Customize mode: props for the drag handle, e.g. from a drag library. */
  dragHandleProps?: Partial<IconButtonProps>;
  moveLabel?: string;
};
export function DashboardWidget({
  type = "chart",
  mode = "view",
  isSelected,
  title,
  timeRange,
  value,
  change,
  menu,
  moreLabel = "More",
  onRemove,
  removeLabel = "Remove widget",
  dragHandleProps,
  moveLabel = "Move widget",
  className,
  children,
  ...props
}: DashboardWidgetProps) {
  const titleId = useId();
  const isMetric = type === "metric";
  return (
    <section
      aria-labelledby={titleId}
      aria-current={isSelected ? "true" : undefined}
      {...props}
      className={clsx(
        className,
        "dashboard-widget",
        `dashboard-widget-${type}`,
        `dashboard-widget-${mode}`,
        isSelected && "dashboard-widget-selected",
      )}
    >
      {mode === "customize" && (
        <div className="dashboard-widget-edit">
          <IconButton
            aria-label={moveLabel}
            size="small"
            variant="subtle"
            {...dragHandleProps}
          >
            <IconMove />
          </IconButton>
          <IconButton
            aria-label={removeLabel}
            size="small"
            variant="subtle"
            onPress={onRemove}
          >
            <IconX />
          </IconButton>
        </div>
      )}
      {isMetric ? (
        <>
          <TextSmall elementType="h3" id={titleId}>
            {title}
          </TextSmall>
          <TextHeading elementType="p">{value}</TextHeading>
          {change && <TextSmall elementType="p">{change}</TextSmall>}
        </>
      ) : (
        <>
          <div className="dashboard-widget-header">
            <div className="dashboard-widget-titles">
              <TextStrong elementType="h3" id={titleId}>
                {title}
              </TextStrong>
              {timeRange && <TextSmall elementType="p">{timeRange}</TextSmall>}
            </div>
            {mode === "view" && menu && (
              <MenuTrigger>
                <IconButton
                  aria-label={moreLabel}
                  size="small"
                  variant="subtle"
                >
                  <IconMoreHorizontal />
                </IconButton>
                <MenuPopover placement="bottom end">
                  <Menu>{menu}</Menu>
                </MenuPopover>
              </MenuTrigger>
            )}
          </div>
          <div className="dashboard-widget-content">{children}</div>
        </>
      )}
    </section>
  );
}
