/**
 * Lighthouse page templates. A template sets the page regions and their order;
 * the content of each region is passed in. Templates take placeholder content
 * only: real content belongs on pages. Every template has a top nav slot and
 * a left nav slot; the TopNav and LeftNav organisms (Shell.tsx) fill them.
 */
import clsx from "clsx";
import { ComponentPropsWithoutRef, ReactNode } from "react";
import "./lighthouse.css";

type DivProps = ComponentPropsWithoutRef<"div">;

/**
 * Shared page frame used by the templates: a top nav slot, a left nav slot,
 * then the main column. Pass a TopNav as `topNav` and a LeftNav as `leftNav`
 * (both in Shell.tsx); a slot left out keeps its space and stays empty. Not a
 * Figma component of its own.
 */
export type AppShellProps = DivProps & {
  /** Slot for the top nav: a TopNav organism. Empty when left out. */
  topNav?: ReactNode;
  /** Slot for the left nav: a LeftNav organism. Empty when left out. */
  leftNav?: ReactNode;
};
export function AppShell({
  topNav,
  leftNav,
  className,
  children,
  ...props
}: AppShellProps) {
  return (
    <div {...props} className={clsx(className, "app-shell")}>
      <header className="app-shell-top-nav" data-slot="top-nav">
        {topNav}
      </header>
      <div className="app-shell-body">
        <nav
          aria-label="Left nav slot"
          className="app-shell-left-nav"
          data-slot="left-nav"
        >
          {leftNav}
        </nav>
        <main className="app-shell-main">{children}</main>
      </div>
    </div>
  );
}

type TemplateBase = Omit<AppShellProps, "children">;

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
  /** Reserved slot for a way to switch views. Not designed yet, so templates leave it empty. */
  viewSwitcher?: ReactNode;
  /** DataTable, or an EmptyState when there is nothing to list. */
  children: ReactNode;
  /** TableFooter. */
  tableFooter?: ReactNode;
};
export function TemplateObjectCollection({
  header,
  widgets,
  filters,
  bulkActions,
  viewSwitcher,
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
      <div
        aria-label="View switcher slot"
        className="template-view-switcher"
        data-slot="view-switcher"
        role="group"
      >
        {viewSwitcher}
      </div>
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
  /** ObjectHeader. Region 1. */
  header: ReactNode;
  /** StatusRegion, for objects whose state changes over time. Region 2. */
  status?: ReactNode;
  /** Focused views, usually Tabs. Region 3. */
  views?: ReactNode;
  /** Main column of SectionCards. Region 4. */
  children: ReactNode;
  /** Narrow right rail of SectionCards. Region 5. */
  aside?: ReactNode;
  /** Outlines and numbers each region, for design review. */
  showRegions?: boolean;
};
export function TemplateObjectDetails({
  header,
  status,
  views,
  aside,
  showRegions,
  children,
  className,
  ...shell
}: TemplateObjectDetailsProps) {
  return (
    <AppShell
      {...shell}
      className={clsx(
        className,
        "template-object-details",
        showRegions && "template-show-regions",
      )}
    >
      <div className="template-region" data-region="Object header">
        {header}
      </div>
      {status && (
        <div className="template-region" data-region="Status region">
          {status}
        </div>
      )}
      {views && (
        <div className="template-region" data-region="Focused views">
          {views}
        </div>
      )}
      <div className="template-view-content">
        <div
          className="template-view-main template-region"
          data-region="Main column"
        >
          {children}
        </div>
        {aside && (
          <div
            className="template-view-aside template-region"
            data-region="Right rail"
          >
            {aside}
          </div>
        )}
      </div>
    </AppShell>
  );
}
