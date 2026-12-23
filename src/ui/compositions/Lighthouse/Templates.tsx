/**
 * Lighthouse page templates. A template sets the page regions and their order;
 * the content of each region is passed in. Templates take placeholder content
 * only: real content belongs on pages. Every page template has a top nav slot
 * and a left nav slot; the TopNav and LeftNav organisms (Shell.tsx) fill them.
 *
 * The props carry the names of Alloy's templates (alloy-react/src/templates),
 * so a move to Alloy is a change of import. Where Figma has something Alloy's
 * template does not, the prop is described as "bw-sds only".
 */
import clsx from "clsx";
import { DialogModal, Skeleton, TextStrong } from "primitives";
import {
  ComponentPropsWithoutRef,
  KeyboardEvent,
  ReactNode,
  useEffect,
  useRef,
} from "react";
import {
  DashboardWidgetStateContext,
  type DashboardWidgetState,
} from "./dashboardWidgetState";
import "./lighthouse.css";
import { OverlayPanel } from "./OverlayPanel";
import {
  TaskActionBar,
  type TaskAction,
  type TaskNamedAction,
} from "./TaskActionBar";

type DivProps = ComponentPropsWithoutRef<"div">;

/** A slot counts as filled unless it is undefined, null or false. */
const isSlotFilled = (slot: ReactNode) =>
  slot !== undefined && slot !== null && slot !== false;

/**
 * Shared page frame used by the templates: the top nav across the page, the
 * left nav beside the main column. Pass a TopNav as `topNav` and a LeftNav as
 * `leftNav` (both in Shell.tsx). A slot left out takes no space, for an app
 * that already draws its own shell. Not a Figma component of its own.
 */
export type AppShellProps = DivProps & {
  /** Top nav of the app shell: a TopNav organism. */
  topNav?: ReactNode;
  /** Left nav of the app shell: a LeftNav organism. */
  leftNav?: ReactNode;
  /** A panel docked between the left nav and the main column. */
  startPanel?: ReactNode;
  /** A panel docked after the main column, at the end of the page. */
  endPanel?: ReactNode;
};
export function AppShell({
  topNav,
  leftNav,
  startPanel,
  endPanel,
  className,
  children,
  ...props
}: AppShellProps) {
  return (
    <div {...props} className={clsx(className, "app-shell")}>
      {isSlotFilled(topNav) && (
        <header className="app-shell-top-nav" data-slot="top-nav">
          {topNav}
        </header>
      )}
      <div className="app-shell-body">
        {isSlotFilled(leftNav) && (
          <div className="app-shell-left-nav" data-slot="left-nav">
            {leftNav}
          </div>
        )}
        {isSlotFilled(startPanel) && (
          <div className="app-shell-panel app-shell-panel-start">
            {startPanel}
          </div>
        )}
        <main className="app-shell-main">{children}</main>
        {isSlotFilled(endPanel) && (
          <div className="app-shell-panel app-shell-panel-end">{endPanel}</div>
        )}
      </div>
    </div>
  );
}

type TemplateBase = Omit<AppShellProps, "children" | "startPanel" | "endPanel">;

/**
 * Figma: "Template - Object Collection" (5041:6552). A list of things a
 * customer owns: search, filter, select and act on many at once.
 */
export type TemplateObjectCollectionState =
  | "default"
  | "empty"
  | "error"
  | "loading"
  | "no-results";
export type TemplateObjectCollectionProps = TemplateBase & {
  /** PageHeader. */
  header: ReactNode;
  /**
   * Tabs under the page header, for related but different objects on one page.
   * Never for another view of the same list.
   */
  tabs?: ReactNode;
  /** Widget row: widgets that filter the table, above the filters. */
  widgets?: ReactNode;
  /**
   * Placeholder slot for a way to switch views. Not designed yet: the agreed
   * rule is one table view per list.
   */
  viewSwitcher?: ReactNode;
  /** FilterBar. */
  filters?: ReactNode;
  /** FilterPanel, docked beside the regions under the top nav. */
  filterPanel?: ReactNode;
  /**
   * BulkActionBar. Only shown while `hasSelection` is true and the state is
   * `default`.
   */
  bulkActions?: ReactNode;
  /** True while at least one row is selected. */
  hasSelection?: boolean;
  /**
   * The list itself: a DataTable (with `isLoading` while loading), or an
   * EmptyState when there is nothing to list or the list could not be loaded.
   */
  children: ReactNode;
  /** TableFooter. Only shown in the `default` and `loading` states. */
  tableFooter?: ReactNode;
  /**
   * Which state the collection is in. The page decides; the template only
   * drops the regions that state does not have.
   */
  state?: TemplateObjectCollectionState;
};
export function TemplateObjectCollection({
  header,
  tabs,
  widgets,
  viewSwitcher,
  filters,
  filterPanel,
  bulkActions,
  hasSelection = false,
  tableFooter,
  state = "default",
  children,
  className,
  ...shell
}: TemplateObjectCollectionProps) {
  const showBulkActions = hasSelection && state === "default";
  const showTableFooter = state === "default" || state === "loading";
  return (
    <AppShell
      {...shell}
      startPanel={filterPanel}
      className={clsx(className, "template-object-collection")}
      data-state={state}
    >
      {header}
      {tabs}
      {isSlotFilled(widgets) && (
        <div className="template-widgets">{widgets}</div>
      )}
      {isSlotFilled(viewSwitcher) && (
        <div
          aria-label="View switcher"
          className="template-view-switcher"
          data-slot="view-switcher"
          role="group"
        >
          {viewSwitcher}
        </div>
      )}
      {filters}
      {showBulkActions && bulkActions}
      <div className="template-table">
        {children}
        {showTableFooter && tableFooter}
      </div>
    </AppShell>
  );
}

/**
 * Figma: "Template - Object Details" (5026:16779). One object and everything
 * about it: attributes, status and the objects it links to.
 */
export type TemplateObjectDetailsState =
  | "default"
  | "provisioning"
  | "provisioning-failed"
  | "loading"
  | "error";
export type TemplateObjectDetailsProps = TemplateBase & {
  /** ObjectHeader. Region 1. */
  header: ReactNode;
  /** StatusRegion, for objects whose state changes over time. Region 2. */
  status?: ReactNode;
  /**
   * Page-level message under the status region, usually a Notification, for
   * example while the object is provisioning. When provisioning failed it is
   * an alert that says why, with the button that tries again.
   */
  notification?: ReactNode;
  /** Focused views, usually Tabs. Region 3. */
  views?: ReactNode;
  /** Placeholder slot for widgets above the content. */
  widgets?: ReactNode;
  /** Main column of SectionCards. Region 4. */
  children: ReactNode;
  /** Narrow right rail of SectionCards. Region 5. */
  aside?: ReactNode;
  /**
   * Which state the object is in. The page decides. In `loading` a skeleton
   * stands in for every region under the header. In `error` (bw-sds only)
   * only the children show: an EmptyState that says what went wrong. In
   * `provisioning` and `provisioning-failed` (the second is bw-sds only) the
   * widgets and the view content are dimmed and cannot be used until the
   * object is ready; the status region and the notification say where it is.
   */
  state?: TemplateObjectDetailsState;
  /**
   * bw-sds only. An ActionBar under the page, for a details page that is
   * edited as a whole. Off unless passed: editing is save as you go.
   */
  actionBar?: ReactNode;
  /**
   * bw-sds only. Shows the design-review note of each region above it, as
   * the Figma template does with "Show annotations".
   */
  showRegions?: boolean;
};
export function TemplateObjectDetails({
  header,
  status,
  notification,
  views,
  widgets,
  aside,
  state = "default",
  actionBar,
  showRegions,
  children,
  className,
  ...shell
}: TemplateObjectDetailsProps) {
  // `inert` keeps pointer, keyboard and screen readers out of what is dimmed.
  // React 18 has no type for it and passes the empty string through.
  const isLocked = state === "provisioning" || state === "provisioning-failed";
  const locked = isLocked ? { inert: "" } : undefined;
  const region = (name: keyof typeof objectDetailsNotes, content: ReactNode) =>
    isSlotFilled(content) && (
      <div
        className="template-region"
        data-region={name}
        data-annotation={showRegions ? objectDetailsNotes[name] : undefined}
      >
        {content}
      </div>
    );
  return (
    <AppShell
      {...shell}
      className={clsx(
        className,
        "template-object-details",
        showRegions && "template-show-regions",
      )}
      data-state={state}
    >
      {state === "error" ? (
        children
      ) : (
        <>
          {region("Object header", header)}
          {state === "loading" ? (
            <TemplateObjectDetailsSkeleton />
          ) : (
            <>
              {region("Status region", status)}
              {notification}
              {region("Focused views", views)}
              {isSlotFilled(widgets) && (
                <div className="template-widgets" {...locked}>
                  {widgets}
                </div>
              )}
              <div className="template-view-content" {...locked}>
                <div
                  className="template-view-main template-region"
                  data-region="Main column"
                >
                  {children}
                </div>
                {isSlotFilled(aside) && (
                  <div
                    className="template-view-aside template-region"
                    data-region="Right rail"
                    data-annotation={
                      showRegions ? objectDetailsNotes["Right rail"] : undefined
                    }
                  >
                    {aside}
                  </div>
                )}
              </div>
            </>
          )}
          {isSlotFilled(actionBar) && (
            <div className="template-action-bar">{actionBar}</div>
          )}
        </>
      )}
    </AppShell>
  );
}

/** The notes the Figma template shows above its regions. */
const objectDetailsNotes = {
  "Object header":
    "OBJECT HEADER · identity slot on the left swaps atoms per object (number: identifier + country + type; user: avatar + name + role; profile: name + countries). Actions on the right.",
  "Status region":
    "OPTIONAL · STATUS REGION · for objects whose state changes over time: campaign and brand registration, requirements, provisioning.",
  "Focused views":
    'OPTIONAL · FOCUSED VIEWS · hide when an object only has an Overview. "More" overflow for objects with many views (numbers, up to 50). Country view only on constructs with country settings (Nov 19).',
  "Right rail": "OPTIONAL · RIGHT RAIL (open, Nov 12)",
};

/** The loading state of Object Details: tabs, two blocks and one wide block. */
function TemplateObjectDetailsSkeleton() {
  return (
    <div className="template-skeleton" role="status" aria-label="Loading">
      <div className="template-skeleton-tabs">
        {[1, 2, 3, 4, 5].map((key) => (
          <Skeleton key={key} />
        ))}
      </div>
      <div className="template-view-content">
        <div className="template-view-main">
          <Skeleton shape="block" />
        </div>
        <div className="template-view-aside">
          <Skeleton shape="block" />
        </div>
      </div>
      <Skeleton shape="block" />
    </div>
  );
}

/**
 * Figma: "Template - Dashboard" (5036:5906). A page of widgets on a grid of
 * 12 columns that the customer can rearrange.
 */
export type TemplateDashboardState = "view" | "customize" | "loading" | "empty";
export type TemplateDashboardProps = TemplateBase & {
  /** PageHeader. */
  header: ReactNode;
  /**
   * Page-level message above the grid, usually a Notification, for example
   * while customizing.
   */
  notification?: ReactNode;
  /**
   * The widgets, each in a DashboardGridItem that says how many of the 12
   * columns it spans. A DropZone can follow them while customizing.
   */
  children: ReactNode;
  /**
   * The widget library, an OverlayPanel docked beside the grid. Only shown in
   * the `customize` state.
   */
  customizePanel?: ReactNode;
  /**
   * Whether the dashboard is being viewed or customized. The page decides.
   * `loading` and `empty` (both bw-sds only) are the view while its data is
   * on the way, or when there is none yet: every DashboardWidget inside takes
   * that state unless it sets its own.
   */
  state?: TemplateDashboardState;
};
export function TemplateDashboard({
  header,
  notification,
  customizePanel,
  state = "view",
  children,
  className,
  ...shell
}: TemplateDashboardProps) {
  const widgetState: DashboardWidgetState | undefined =
    state === "loading" || state === "empty" ? state : undefined;
  return (
    <AppShell
      {...shell}
      endPanel={state === "customize" && customizePanel}
      className={clsx(className, "template-dashboard")}
      data-state={state}
    >
      {header}
      {notification}
      <div
        className="template-dashboard-grid"
        aria-busy={state === "loading" || undefined}
      >
        <DashboardWidgetStateContext.Provider value={widgetState}>
          {children}
        </DashboardWidgetStateContext.Provider>
      </div>
    </AppShell>
  );
}

/**
 * One cell of the TemplateDashboard grid. `size` is the number of the 12
 * columns it spans, as on Alloy's Col. Below 768px every item is full width.
 */
export type DashboardGridItemProps = DivProps & {
  size?: 3 | 4 | 6 | 8 | 12;
};
export function DashboardGridItem({
  size = 12,
  className,
  ...props
}: DashboardGridItemProps) {
  return (
    <div
      {...props}
      className={clsx(
        className,
        "template-dashboard-item",
        `template-dashboard-item-${size}`,
      )}
    />
  );
}

/**
 * Figma: "Template - Task flow" (5039:6364). A task done in steps: select,
 * fill in, review, then the result. The stepper and the step's buttons sit in
 * a TaskActionBar that floats near the bottom of the page.
 */
export type TemplateTaskFlowStep = "select" | "form" | "review" | "result";
export type TemplateTaskFlowAction = TaskAction;
export type TemplateTaskFlowNamedAction = TaskNamedAction;
export type TemplateTaskFlowProps = TemplateBase & {
  /** PageHeader: the task's title and where it started. */
  header: ReactNode;
  /**
   * Which kind of step is showing. On `result` every step is marked as done
   * and the step heading, Cancel and Back are not shown: the primary action
   * leaves the task.
   */
  step?: TemplateTaskFlowStep;
  /**
   * Names of the task's steps, in order, two to six of them. They fill the
   * stepper and the step heading. Leave it out for a task with one step.
   */
  steps?: string[];
  /** Position of the current step in `steps`, counted from 1. */
  currentStep?: number;
  /**
   * Shows a line that names the step under the page header, for example
   * "Step 2 of 4: Details". Needs at least two `steps`.
   */
  hasStepHeading?: boolean;
  /** Filters for a step that lists things to choose from. Off unless passed. */
  filters?: ReactNode;
  /** Content of the current step: SectionCards, stacked. */
  children: ReactNode;
  /**
   * Summary card beside the step content, for a task with a running total.
   * Off unless passed. It stays in view while a long step scrolls.
   */
  summary?: ReactNode;
  /** Cancel button. Label defaults to "Cancel". */
  cancelAction?: TemplateTaskFlowAction;
  /** Back button. Leave it out on the first step. Label defaults to "Back". */
  backAction?: TemplateTaskFlowAction;
  /** Save draft button. Off unless passed. Label defaults to "Save draft". */
  saveDraftAction?: TemplateTaskFlowAction;
  /** One more button beside the primary one, such as "Download results". */
  secondaryAction?: TemplateTaskFlowNamedAction;
  /** The step's main button: Next, Submit, or the way out on `result`. */
  primaryAction?: TemplateTaskFlowNamedAction;
};
export function TemplateTaskFlow({
  header,
  step = "form",
  steps = [],
  currentStep = 1,
  hasStepHeading = false,
  filters,
  summary,
  cancelAction,
  backAction,
  saveDraftAction,
  secondaryAction,
  primaryAction,
  children,
  className,
  ...shell
}: TemplateTaskFlowProps) {
  const isResult = step === "result";
  const hasSummary = isSlotFilled(summary);
  const showStepHeading = hasStepHeading && !isResult && steps.length >= 2;
  return (
    <AppShell
      {...shell}
      className={clsx(className, "template-task-flow")}
      data-step={step}
    >
      {header}
      {showStepHeading && (
        <TextStrong className="template-task-flow-step-heading">
          Step {currentStep} of {steps.length}: {steps[currentStep - 1]}
        </TextStrong>
      )}
      {filters}
      <div className="template-task-flow-body">
        <div className="template-task-flow-content">{children}</div>
        {hasSummary && (
          <div className="template-task-flow-summary">{summary}</div>
        )}
      </div>
      <div
        className={clsx(
          "template-task-flow-bar",
          hasSummary && "template-task-flow-bar-beside-summary",
        )}
      >
        <TaskActionBar
          steps={steps}
          currentStep={currentStep}
          allStepsDone={isResult}
          cancelAction={isResult ? undefined : cancelAction}
          backAction={isResult ? undefined : backAction}
          saveDraftAction={saveDraftAction}
          secondaryAction={secondaryAction}
          primaryAction={primaryAction}
        />
      </div>
    </AppShell>
  );
}

/**
 * Figma: "Template - Overlays" (5042:7770). A page-level layer over the page
 * underneath. The page itself is not part of this template: render it as
 * usual and put a TemplateOverlay beside it.
 *
 * - `side-panel`: an OverlayPanel on the right edge, with a scrim
 * - `modal`: an OverlayPanel in the middle of the page, with a scrim
 * - `flyout`: a narrow OverlayPanel at the top right without a scrim, so the
 *   page stays usable
 */
export type TemplateOverlayType = "side-panel" | "modal" | "flyout";
export type TemplateOverlayProps = {
  /** Which page-level layer to show. */
  type?: TemplateOverlayType;
  /** Title of the overlay panel. */
  title: string;
  /** When true, the overlay is showing. */
  open?: boolean;
  /** Called when the overlay is closed: its close button, the scrim or Escape. */
  onDismiss?: () => void;
  /** Content of the overlay panel. */
  children?: ReactNode;
  /** Footer of the overlay panel, usually its buttons. */
  footer?: ReactNode;
};
export function TemplateOverlay({
  type = "side-panel",
  title,
  open = false,
  onDismiss,
  footer,
  children,
}: TemplateOverlayProps) {
  if (type === "flyout") {
    return open ? (
      <TemplateOverlayFlyout
        title={title}
        footer={footer}
        onDismiss={onDismiss}
      >
        {children}
      </TemplateOverlayFlyout>
    ) : null;
  }
  return (
    <DialogModal
      isDismissable
      isOpen={open}
      onOpenChange={(isOpen) => {
        if (!isOpen) onDismiss?.();
      }}
    >
      <OverlayPanel type={type} heading={title} footer={footer}>
        {children}
      </OverlayPanel>
    </DialogModal>
  );
}

/**
 * The flyout has no scrim and does not trap focus: the page stays usable. It
 * takes focus when it opens and closes on Escape.
 */
function TemplateOverlayFlyout({
  title,
  footer,
  onDismiss,
  children,
}: Pick<TemplateOverlayProps, "title" | "footer" | "onDismiss" | "children">) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.focus();
  }, []);
  const closeOnEscape = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") onDismiss?.();
  };
  return (
    <div
      ref={ref}
      className="template-overlay-flyout"
      tabIndex={-1}
      onKeyDown={closeOnEscape}
    >
      <OverlayPanel
        type="flyout"
        heading={title}
        footer={footer}
        onClose={onDismiss}
      >
        {children}
      </OverlayPanel>
    </div>
  );
}

/**
 * Figma: "Template - Library" (5043:7521). Files a customer keeps and reuses,
 * such as media: upload, find, see where each one is used.
 */
export type TemplateLibraryProps = TemplateBase & {
  /** PageHeader. */
  header: ReactNode;
  /** FilterBar. */
  filters?: ReactNode;
  /** DropZone for uploads. Leave it out for a read-only library. */
  dropZone?: ReactNode;
  /** The list of files: a SectionCard of ListRows. */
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
        {isSlotFilled(details) && (
          <div className="template-view-aside template-library-details">
            {details}
          </div>
        )}
      </div>
    </AppShell>
  );
}

/**
 * Figma: "Template - Catalog" (5043:7789). Things a customer can pick and
 * run, such as reports, in groups by category, with the recent runs below.
 */
export type TemplateCatalogProps = TemplateBase & {
  /** PageHeader. */
  header: ReactNode;
  /**
   * Tabs, for example Catalog, Scheduled and History. Leave them out for a
   * catalog with one view.
   */
  tabs?: ReactNode;
  /** FilterBar. */
  filters?: ReactNode;
  /** The category groups: a CatalogGroup each. */
  children: ReactNode;
  /** Recent runs, usually a SectionCard holding a list. */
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

/**
 * One category of the TemplateCatalog: a title and a grid of cards, three to
 * a row. Not a Figma component of its own ("Category group" in the template).
 */
export type CatalogGroupProps = Omit<
  ComponentPropsWithoutRef<"section">,
  "title"
> & {
  title: ReactNode;
};
export function CatalogGroup({
  title,
  className,
  children,
  ...props
}: CatalogGroupProps) {
  return (
    <section {...props} className={clsx(className, "catalog-group")}>
      <TextStrong elementType="h2">{title}</TextStrong>
      <div className="catalog-group-items">{children}</div>
    </section>
  );
}
