/**
 * BUILT FROM FIGMA: NEEDS DESIGN REVIEW
 * These components did not exist in code. They were built from the Lighthouse
 * organisms on the Atomic page of the SDS Figma file (Organisms section) so
 * that Code Connect has something to map to. Each export names its Figma
 * component. Check them against the orange "Built by Claude: check these"
 * section on the Atomic page, then remove this notice.
 */
import clsx from "clsx";
import { IconMoreHorizontal, IconX } from "icons";
import {
  IconButton,
  Navigation,
  Skeleton,
  Table,
  TextSmall,
  TextStrong,
  type TableProps,
} from "primitives";
import { ComponentPropsWithoutRef, ReactNode } from "react";
import "./lighthouse.css";
import { SectionHeader } from "./Molecules";

type DivProps = ComponentPropsWithoutRef<"div">;

/**
 * Figma: "Suite nav" (5010:10941). Top bar of the suite: logo and account
 * select at the start, global search in the middle, app links at the end.
 */
export type SuiteNavProps = Omit<
  ComponentPropsWithoutRef<"header">,
  "children"
> & {
  /** Logo, usually followed by the account SelectField. */
  start?: ReactNode;
  /** Global Search. */
  search?: ReactNode;
  /** NavigationPills, AppSuite and account menu. */
  end?: ReactNode;
};
export function SuiteNav({
  start,
  search,
  end,
  className,
  ...props
}: SuiteNavProps) {
  return (
    <header {...props} className={clsx(className, "suite-nav")}>
      <div className="suite-nav-start">{start}</div>
      <div className="suite-nav-search">{search}</div>
      <div className="suite-nav-end">{end}</div>
    </header>
  );
}

/** Figma: "App nav" (5026:12859). Vertical rail of NavigationButtons for the current app. */
export type AppNavProps = ComponentPropsWithoutRef<"nav"> & {
  /** Which app the rail belongs to. Sets the rail background. */
  app?: "provisioning" | "admin" | "bw-admin";
};
export function AppNav({
  app = "provisioning",
  className,
  ...props
}: AppNavProps) {
  return (
    <Navigation
      aria-label="App"
      direction="column"
      {...props}
      className={clsx(className, "app-nav", `app-nav-${app}`)}
    />
  );
}

/**
 * Figma: "Section card" (5050:8422). The building block of details, library,
 * catalog and task flow pages: a SectionHeader and a content slot.
 */
export type SectionCardProps = Omit<DivProps, "title"> & {
  /** Card pads its content. List lets ListRows run edge to edge. */
  variant?: "card" | "list";
  title?: ReactNode;
  subtitle?: ReactNode;
  actions?: ReactNode;
};
export function SectionCard({
  variant = "card",
  title,
  subtitle,
  actions,
  className,
  children,
  ...props
}: SectionCardProps) {
  return (
    <section
      {...props}
      className={clsx(className, "section-card", `section-card-${variant}`)}
    >
      {title && (
        <SectionHeader title={title} subtitle={subtitle} actions={actions} />
      )}
      <div
        className="section-card-content"
        role={variant === "list" ? "list" : undefined}
      >
        {children}
      </div>
    </section>
  );
}

/**
 * Figma: "Overlay panel" (5050:8946). The panel inside the overlays template:
 * header with close, a content slot and a footer slot.
 */
export type OverlayPanelProps = Omit<DivProps, "title"> & {
  type?: "side-panel" | "modal" | "flyout";
  title: ReactNode;
  footer?: ReactNode;
  onClose?: () => void;
};
export function OverlayPanel({
  type = "side-panel",
  title,
  footer,
  onClose,
  className,
  children,
  ...props
}: OverlayPanelProps) {
  return (
    <div
      {...props}
      className={clsx(className, "overlay-panel", `overlay-panel-${type}`)}
    >
      <SectionHeader
        title={title}
        actions={
          onClose && (
            <IconButton
              aria-label="Close"
              variant="subtle"
              size="small"
              onPress={onClose}
            >
              <IconX />
            </IconButton>
          )
        }
      />
      <div className="overlay-panel-content">{children}</div>
      {footer && <div className="overlay-panel-footer">{footer}</div>}
    </div>
  );
}

/**
 * Figma: "Object header" (5050:8782). Top of every details page: account path
 * and identity atoms at the start, actions at the end.
 */
export type ObjectHeaderProps = DivProps & {
  /** An AccountPath. */
  path?: ReactNode;
  actions?: ReactNode;
};
export function ObjectHeader({
  path,
  actions,
  className,
  children,
  ...props
}: ObjectHeaderProps) {
  return (
    <header {...props} className={clsx(className, "object-header")}>
      <div className="object-header-identity">
        {path}
        <div className="object-header-identity-row">{children}</div>
      </div>
      {actions && <div className="page-header-actions">{actions}</div>}
    </header>
  );
}

/**
 * Figma: "Filter bar" (5099:10962). Filter band above a table, card grid or
 * chart: Search plus FilterDropdowns, and an optional row of applied filters.
 */
export type FilterBarProps = DivProps & {
  /** Removable TagKeyValue chips and a clear link, shown under the filters. */
  appliedFilters?: ReactNode;
};
export function FilterBar({
  appliedFilters,
  className,
  children,
  ...props
}: FilterBarProps) {
  return (
    <div role="search" {...props} className={clsx(className, "filter-bar")}>
      <div className="filter-bar-filters">{children}</div>
      {appliedFilters && (
        <div className="filter-bar-applied">{appliedFilters}</div>
      )}
    </div>
  );
}

/**
 * Figma: "Data table" (5050:8781). The Table primitive inside a bordered
 * surface, with a loading state of skeleton rows. Compose it with TableHead,
 * TableColumn, TableBody, TableRow and TableCell.
 */
export type DataTableProps = TableProps & {
  isLoading?: boolean;
  /** Number of skeleton rows shown while loading. */
  loadingRows?: number;
};
export function DataTable({
  isLoading,
  loadingRows = 5,
  className,
  ...props
}: DataTableProps) {
  return (
    <div className={clsx(className, "data-table")} aria-busy={isLoading}>
      {isLoading ? (
        <div className="data-table-loading">
          {Array.from({ length: loadingRows }, (_, i) => (
            <div key={i} className="data-table-loading-row">
              <Skeleton />
              <Skeleton />
              <Skeleton />
            </div>
          ))}
        </div>
      ) : (
        <Table {...props} />
      )}
    </div>
  );
}

/**
 * Figma: "Dashboard widget" (5045:7954). Organism for the dashboard template.
 * Chart and list widgets take a content slot. The metric type shows a label,
 * a value and a change.
 */
export type DashboardWidgetProps = Omit<DivProps, "title"> & {
  type?: "chart" | "list" | "metric";
  title: ReactNode;
  /** Time range for chart and list widgets, or the change line for a metric. */
  subtitle?: ReactNode;
  /** The value of a metric widget. */
  value?: ReactNode;
  /** Shows the customize outline and edit controls. */
  isCustomizing?: boolean;
  /** Edit controls shown while customizing, e.g. move and remove buttons. */
  editControls?: ReactNode;
  onMore?: () => void;
};
export function DashboardWidget({
  type = "chart",
  title,
  subtitle,
  value,
  isCustomizing,
  editControls,
  onMore,
  className,
  children,
  ...props
}: DashboardWidgetProps) {
  const classNames = clsx(
    className,
    "dashboard-widget",
    `dashboard-widget-${type}`,
    isCustomizing && "dashboard-widget-customizing",
  );
  return (
    <section {...props} className={classNames}>
      {isCustomizing && editControls && (
        <div className="dashboard-widget-edit-controls">{editControls}</div>
      )}
      {type === "metric" ? (
        <>
          <TextSmall>{title}</TextSmall>
          <span className="dashboard-widget-value">{value}</span>
          {subtitle && <TextSmall>{subtitle}</TextSmall>}
        </>
      ) : (
        <>
          <div className="dashboard-widget-header">
            <div className="dashboard-widget-titles">
              <TextStrong>{title}</TextStrong>
              {subtitle && <TextSmall>{subtitle}</TextSmall>}
            </div>
            {onMore && (
              <IconButton
                aria-label="More"
                variant="subtle"
                size="small"
                onPress={onMore}
              >
                <IconMoreHorizontal />
              </IconButton>
            )}
          </div>
          <div className="dashboard-widget-content">{children}</div>
        </>
      )}
    </section>
  );
}
