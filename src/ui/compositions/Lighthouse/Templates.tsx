/**
 * BUILT FROM FIGMA: NEEDS DESIGN REVIEW
 * These templates did not exist in code. They were built from the Templates
 * section on the Atomic page of the SDS Figma file so that Code Connect has
 * something to map to. Templates set the page regions and their order; the
 * content of each region is passed in. Check them against the orange "Built by
 * Claude: check these" section on the Atomic page, then remove this notice.
 */
import clsx from "clsx";
import { ComponentPropsWithoutRef, ReactNode } from "react";
import "./lighthouse.css";

type DivProps = ComponentPropsWithoutRef<"div">;

/**
 * Shared page frame used by the templates: SuiteNav on top, optional AppNav
 * rail, then the main column. Not a Figma component of its own.
 */
export type AppShellProps = DivProps & {
  suiteNav?: ReactNode;
  appNav?: ReactNode;
  /** Pinned under the main column, for example an ActionBar. */
  footer?: ReactNode;
  /** Layered over the page, for example a scrim and OverlayPanel. */
  overlay?: ReactNode;
};
export function AppShell({
  suiteNav,
  appNav,
  footer,
  overlay,
  className,
  children,
  ...props
}: AppShellProps) {
  return (
    <div {...props} className={clsx(className, "app-shell")}>
      {suiteNav}
      <div className="app-shell-body">
        {appNav}
        <main className="app-shell-main">{children}</main>
      </div>
      {footer}
      {overlay}
    </div>
  );
}

type TemplateBase = Omit<AppShellProps, "children" | "footer" | "overlay">;

/**
 * Figma: "Template - Object Collection" (5041:6552). A list of things a
 * customer owns: search, filter, select and act on many at once.
 */
export type TemplateObjectCollectionProps = TemplateBase & {
  /** PageHeader. */
  header: ReactNode;
  /** Optional summary widgets above the filters. */
  widgets?: ReactNode;
  /** FilterBar. */
  filters?: ReactNode;
  /** BulkActionBar, shown while rows are selected. */
  bulkActions?: ReactNode;
  /** DataTable, or an EmptyState when there is nothing to list. */
  children: ReactNode;
  /** TableFooter. */
  tableFooter?: ReactNode;
  overlay?: ReactNode;
};
export function TemplateObjectCollection({
  header,
  widgets,
  filters,
  bulkActions,
  tableFooter,
  children,
  className,
  ...shell
}: TemplateObjectCollectionProps) {
  return (
    <AppShell
      {...shell}
      className={clsx(className, "template-object-collection")}
    >
      {header}
      {widgets && <div className="template-widgets">{widgets}</div>}
      {filters}
      {bulkActions}
      <div className="template-table">
        {children}
        {tableFooter}
      </div>
    </AppShell>
  );
}

/**
 * Figma: "Template - Object Details" (5026:16779). One object and everything
 * about it: attributes, status and the objects it links to.
 */
export type TemplateObjectDetailsProps = TemplateBase & {
  /** ObjectHeader. */
  header: ReactNode;
  /** StatusRegion. */
  status?: ReactNode;
  /** Focused views, usually Tabs. */
  views?: ReactNode;
  /** Main column of SectionCards. */
  children: ReactNode;
  /** Narrow side column of SectionCards. */
  aside?: ReactNode;
};
export function TemplateObjectDetails({
  header,
  status,
  views,
  aside,
  children,
  className,
  ...shell
}: TemplateObjectDetailsProps) {
  return (
    <AppShell {...shell} className={clsx(className, "template-object-details")}>
      {header}
      {status}
      {views}
      <div className="template-view-content">
        <div className="template-view-main">{children}</div>
        {aside && <div className="template-view-aside">{aside}</div>}
      </div>
    </AppShell>
  );
}

/**
 * Figma: "Template - Dashboard" (5036:5906). Landing page that summarizes
 * status on a 12 column widget grid.
 */
export type TemplateDashboardProps = TemplateBase & {
  header: ReactNode;
  /** DashboardWidgets. Wrap each in DashboardGridItem to set its span. */
  children: ReactNode;
  /** Widget library shown beside the grid while customizing. */
  customizePanel?: ReactNode;
};
export function TemplateDashboard({
  header,
  customizePanel,
  children,
  className,
  ...shell
}: TemplateDashboardProps) {
  return (
    <AppShell {...shell} className={clsx(className, "template-dashboard")}>
      {header}
      <div className="template-view-content">
        <div className="template-dashboard-grid">{children}</div>
        {customizePanel && (
          <div className="template-view-aside">{customizePanel}</div>
        )}
      </div>
    </AppShell>
  );
}
/** One cell of the dashboard grid. `span` is the number of columns out of 12. */
export function DashboardGridItem({
  span = 4,
  className,
  style,
  ...props
}: DivProps & { span?: 3 | 4 | 6 | 8 | 12 }) {
  return (
    <div
      {...props}
      className={clsx(className, "template-dashboard-item")}
      style={{ ...style, gridColumn: `span ${span}` }}
    />
  );
}

/**
 * Figma: "Template - Task flow" (5039:6364). Multi-step task with a summary
 * that stays visible and an action bar pinned to the bottom.
 */
export type TemplateTaskFlowProps = Omit<TemplateBase, "appNav"> & {
  header: ReactNode;
  /** Stepper. */
  stepper?: ReactNode;
  /** Content of the current step. */
  children: ReactNode;
  /** Summary SectionCard. */
  summary?: ReactNode;
  /** ActionBar. */
  actions?: ReactNode;
};
export function TemplateTaskFlow({
  header,
  stepper,
  summary,
  actions,
  children,
  className,
  ...shell
}: TemplateTaskFlowProps) {
  return (
    <AppShell
      {...shell}
      footer={actions}
      className={clsx(className, "template-task-flow")}
    >
      {header}
      {stepper}
      <div className="template-view-content">
        <div className="template-view-main">{children}</div>
        {summary && <div className="template-view-aside">{summary}</div>}
      </div>
    </AppShell>
  );
}

/**
 * Figma: "Template - Overlays" (5042:7770). A page-level layer on top of
 * another template. Pass the OverlayPanel as children.
 */
export type TemplateOverlayProps = DivProps & {
  type?: "side-panel" | "modal" | "flyout";
  /** Called when the scrim is pressed. The flyout has no scrim. */
  onDismiss?: () => void;
};
export function TemplateOverlay({
  type = "side-panel",
  onDismiss,
  className,
  children,
  ...props
}: TemplateOverlayProps) {
  return (
    <div
      {...props}
      className={clsx(
        className,
        "template-overlay",
        `template-overlay-${type}`,
      )}
    >
      {type !== "flyout" && (
        <div className="template-overlay-scrim" onClick={onDismiss} />
      )}
      {children}
    </div>
  );
}

/**
 * Figma: "Template - Library" (5043:7521). App-wide library of reusable files
 * that other objects pick by name.
 */
export type TemplateLibraryProps = TemplateBase & {
  header: ReactNode;
  filters?: ReactNode;
  /** DropZone for uploads. */
  dropZone?: ReactNode;
  /** List of files. */
  children: ReactNode;
  /** Details of the selected file, including where it is used. */
  details?: ReactNode;
};
export function TemplateLibrary({
  header,
  filters,
  dropZone,
  details,
  children,
  className,
  ...shell
}: TemplateLibraryProps) {
  return (
    <AppShell {...shell} className={clsx(className, "template-library")}>
      {header}
      {filters}
      {dropZone}
      <div className="template-view-content">
        <div className="template-view-main">{children}</div>
        {details && <div className="template-view-aside">{details}</div>}
      </div>
    </AppShell>
  );
}

/**
 * Figma: "Template - Catalog" (5043:7789). Things people run rather than
 * records they own: browse by category, run or schedule, download past runs.
 */
export type TemplateCatalogProps = TemplateBase & {
  header: ReactNode;
  /** Tabs, for example Catalog and Scheduled. */
  tabs?: ReactNode;
  filters?: ReactNode;
  /** Category groups. */
  children: ReactNode;
  /** Recent runs SectionCard. */
  recent?: ReactNode;
};
export function TemplateCatalog({
  header,
  tabs,
  filters,
  recent,
  children,
  className,
  ...shell
}: TemplateCatalogProps) {
  return (
    <AppShell {...shell} className={clsx(className, "template-catalog")}>
      {header}
      {tabs}
      {filters}
      {children}
      {recent}
    </AppShell>
  );
}
