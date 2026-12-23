/**
 * BUILT FROM FIGMA: NEEDS DESIGN REVIEW
 * Lighthouse organism built from the Atomic page of the bw-sds Figma file
 * (Organisms section). The export names its Figma component.
 */
import clsx from "clsx";
import { IconMoreHorizontal, IconMove, IconX } from "icons";
import {
  Button,
  IconButton,
  Menu,
  MenuPopover,
  MenuTrigger,
  Skeleton,
  TextHeading,
  TextSmall,
  TextStrong,
  type IconButtonProps,
} from "primitives";
import { ComponentPropsWithoutRef, ReactNode, useContext, useId } from "react";
import { Button as RACButton } from "react-aria-components";
import "./dashboardWidget.css";
import {
  DashboardWidgetStateContext,
  type DashboardWidgetState,
} from "./dashboardWidgetState";

export type { DashboardWidgetState };

/** What a widget says when the page gives it no `message`. */
const defaultMessages = {
  empty: { chart: "No data yet", list: "No items yet", metric: "No data" },
  error: {
    chart: "Could not load this widget",
    list: "Could not load this widget",
    metric: "Could not load",
  },
};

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
 *
 * Figma "State": the header stays and the content changes. `loading` shows
 * skeletons. `empty` and `error` show `message` and `details` in place of the
 * content; `error` adds a retry when `onRetry` is passed (a button on a chart
 * or a list, a link on a metric).
 */
export type DashboardWidgetProps = Omit<
  ComponentPropsWithoutRef<"section">,
  "title"
> & {
  type?: "chart" | "list" | "metric";
  mode?: "view" | "customize";
  isSelected?: boolean;
  /**
   * Whether the widget has its data. Default: `default`, or the state of the
   * TemplateDashboard around it while that is `loading` or `empty`.
   */
  state?: DashboardWidgetState;
  /**
   * `empty` and `error`: the line that says what happened. Defaults to the
   * Figma text, e.g. "No data yet" or "Could not load this widget".
   */
  message?: ReactNode;
  /** `empty` and `error`: the line under it, what will appear or what to do. */
  details?: ReactNode;
  /** `error`: called by the retry. The retry shows when this is passed. */
  onRetry?: () => void;
  retryLabel?: string;
  /** `loading`: what a screen reader hears in place of the content. */
  loadingLabel?: string;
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
  state: stateProp,
  message: messageProp,
  details,
  onRetry,
  retryLabel = "Try again",
  loadingLabel = "Loading",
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
  const stateFromDashboard = useContext(DashboardWidgetStateContext);
  const state = stateProp ?? stateFromDashboard ?? "default";
  const isMetric = type === "metric";
  const message =
    messageProp ??
    (state === "empty" || state === "error"
      ? defaultMessages[state][type]
      : undefined);
  return (
    <section
      aria-labelledby={titleId}
      aria-current={isSelected ? "true" : undefined}
      aria-busy={state === "loading" || undefined}
      {...props}
      className={clsx(
        className,
        "dashboard-widget",
        `dashboard-widget-${type}`,
        `dashboard-widget-${mode}`,
        state !== "default" && `dashboard-widget-${state}`,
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
          {state === "default" && (
            <>
              <TextHeading elementType="p">{value}</TextHeading>
              {change && <TextSmall elementType="p">{change}</TextSmall>}
            </>
          )}
          {state === "loading" && (
            <div
              className="dashboard-widget-metric-loading"
              role="status"
              aria-label={loadingLabel}
            >
              <Skeleton shape="block" />
              <Skeleton />
            </div>
          )}
          {state === "empty" && (
            <>
              <TextHeading elementType="p">{message}</TextHeading>
              {details && <TextSmall elementType="p">{details}</TextSmall>}
            </>
          )}
          {state === "error" && (
            <>
              <TextStrong elementType="p">{message}</TextStrong>
              {details && <TextSmall elementType="p">{details}</TextSmall>}
              {onRetry && (
                <p>
                  <RACButton
                    className="link text-body-link dashboard-widget-retry-link"
                    onPress={onRetry}
                  >
                    {retryLabel}
                  </RACButton>
                </p>
              )}
            </>
          )}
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
          {state === "default" && (
            <div className="dashboard-widget-content">{children}</div>
          )}
          {state === "loading" && (
            <div
              className="dashboard-widget-content dashboard-widget-content-loading"
              role="status"
              aria-label={loadingLabel}
            >
              {type === "chart" ? (
                <Skeleton shape="block" />
              ) : (
                [1, 2, 3, 4, 5].map((line) => <Skeleton key={line} />)
              )}
            </div>
          )}
          {(state === "empty" || state === "error") && (
            <div className="dashboard-widget-content dashboard-widget-content-message">
              <TextStrong elementType="p">{message}</TextStrong>
              {details && <TextSmall elementType="p">{details}</TextSmall>}
              {state === "error" && onRetry && (
                <Button
                  className="dashboard-widget-retry"
                  size="small"
                  variant="neutral"
                  onPress={onRetry}
                >
                  {retryLabel}
                </Button>
              )}
            </div>
          )}
        </>
      )}
    </section>
  );
}
