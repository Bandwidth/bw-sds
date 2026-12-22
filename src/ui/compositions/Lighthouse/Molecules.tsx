/**
 * BUILT FROM FIGMA: NEEDS DESIGN REVIEW
 * These components did not exist in code. They were built from the Lighthouse
 * molecules on the Atomic page of the SDS Figma file (Molecules section) so
 * that Code Connect has something to map to. Each export names its Figma
 * component. Check them against the orange "Built by Claude: check these"
 * section on the Atomic page, then remove this notice.
 */
import clsx from "clsx";
import {
  IconArrowDown,
  IconArrowLeft,
  IconArrowRight,
  IconArrowUp,
  IconChevronDown,
} from "icons";
import {
  Button,
  ListBox,
  ListBoxItem,
  Pagination,
  PaginationGap,
  PaginationList,
  StepIndicator,
  TextContentHeading,
  TextHeading,
  TextSmall,
  TextStrong,
  TextTitlePage,
} from "primitives";
import { ComponentPropsWithoutRef, ReactNode } from "react";
import {
  Button as RACButton,
  DropZone as RACDropZone,
  Popover as RACPopover,
  Select as RACSelect,
  SelectValue as RACSelectValue,
  type DropZoneProps as RACDropZoneProps,
  type SelectProps as RACSelectProps,
} from "react-aria-components";
import "./lighthouse.css";

type DivProps = ComponentPropsWithoutRef<"div">;

/** Figma: "Page header" (5048:8100). Page title, supporting text and an actions slot. */
export type PageHeaderProps = Omit<DivProps, "title"> & {
  title: ReactNode;
  subtitle?: ReactNode;
  /** Buttons for the page, primary action last. */
  actions?: ReactNode;
};
export function PageHeader({
  title,
  subtitle,
  actions,
  className,
  ...props
}: PageHeaderProps) {
  return (
    <header {...props} className={clsx(className, "page-header")}>
      <div className="page-header-titles">
        <TextTitlePage elementType="h1">{title}</TextTitlePage>
        {subtitle && <TextSmall elementType="p">{subtitle}</TextSmall>}
      </div>
      {actions && <div className="page-header-actions">{actions}</div>}
    </header>
  );
}

/** Figma: "Section header" (5048:8123). Heading for a SectionCard with optional supporting text and actions. */
export type SectionHeaderProps = Omit<DivProps, "title"> & {
  title: ReactNode;
  subtitle?: ReactNode;
  actions?: ReactNode;
};
export function SectionHeader({
  title,
  subtitle,
  actions,
  className,
  ...props
}: SectionHeaderProps) {
  return (
    <div {...props} className={clsx(className, "section-header")}>
      <div className="section-header-titles">
        <TextHeading elementType="h2">{title}</TextHeading>
        {subtitle && <TextSmall elementType="p">{subtitle}</TextSmall>}
      </div>
      {actions && <div className="section-header-actions">{actions}</div>}
    </div>
  );
}

/**
 * Figma: "Field" (5048:8130). A label over any value atom (StatusBadge, Tag,
 * AccountPath, LinkedIndicator). Use PropertyField when the value is plain text.
 * Named ValueField in code because the form primitives already export Field.
 */
export type ValueFieldProps = DivProps & { label: ReactNode };
export function ValueField({
  label,
  className,
  children,
  ...props
}: ValueFieldProps) {
  return (
    <div {...props} className={clsx(className, "value-field")}>
      <TextSmall elementType="span">{label}</TextSmall>
      <div className="value-field-value">{children}</div>
    </div>
  );
}

/** Figma: "Bulk action bar" (5048:8138). Shows when rows are selected in a collection. */
export type BulkActionBarProps = DivProps & {
  /** Selected count text, e.g. "25 numbers selected". */
  count: ReactNode;
  onClear?: () => void;
  clearLabel?: string;
};
export function BulkActionBar({
  count,
  onClear,
  clearLabel = "Clear selection",
  className,
  children,
  ...props
}: BulkActionBarProps) {
  return (
    <div
      role="toolbar"
      aria-label="Bulk actions"
      {...props}
      className={clsx(className, "bulk-action-bar")}
    >
      <TextStrong className="bulk-action-bar-count">{count}</TextStrong>
      <div className="bulk-action-bar-actions">{children}</div>
      {onClear && (
        <RACButton className="link-button" onPress={onClear}>
          {clearLabel}
        </RACButton>
      )}
    </div>
  );
}

/**
 * Figma: "Table footer" (5048:8158). Range of total plus pagination, under a
 * data table.
 *
 * Give it the numbers, as on Alloy's TablePagination (totalRows, rowsPerPage,
 * currentPage, onPageChange): it works out the range text and the page
 * buttons. Or pass the `range` text and a Pagination as children, for pages
 * that are links.
 */
export type TableFooterProps = DivProps & {
  /** Total number of rows across all pages. */
  totalRows?: number;
  /** Number of rows on a page. */
  rowsPerPage?: number;
  /** The page showing, counted from 1. */
  currentPage?: number;
  /** Called with the new page number when a page button is pressed. */
  onPageChange?: (page: number) => void;
  /**
   * Range text, e.g. "1 to 25 of 240". Worked out from the numbers when left
   * out.
   */
  range?: ReactNode;
};
export function TableFooter({
  totalRows,
  rowsPerPage = 25,
  currentPage = 1,
  onPageChange,
  range,
  className,
  children,
  ...props
}: TableFooterProps) {
  const hasNumbers = totalRows !== undefined;
  const pageCount = hasNumbers
    ? Math.max(1, Math.ceil(totalRows / rowsPerPage))
    : 1;
  const firstRow = hasNumbers
    ? Math.min((currentPage - 1) * rowsPerPage + 1, totalRows)
    : 0;
  const lastRow = hasNumbers
    ? Math.min(currentPage * rowsPerPage, totalRows)
    : 0;
  const rangeText =
    range ?? (hasNumbers ? `${firstRow} to ${lastRow} of ${totalRows}` : null);
  return (
    <div {...props} className={clsx(className, "table-footer")}>
      <TextSmall className="table-footer-range">{rangeText}</TextSmall>
      {children ??
        (hasNumbers && onPageChange && (
          <Pagination>
            <Button
              aria-label="Previous page"
              className="pagination-link"
              isDisabled={currentPage <= 1}
              variant="subtle"
              onPress={() => onPageChange(currentPage - 1)}
            >
              <IconArrowLeft />
              Previous
            </Button>
            <PaginationList>
              {pagesToShow(currentPage, pageCount).map((page, index) =>
                page === "gap" ? (
                  <PaginationGap key={`gap-${index}`} />
                ) : (
                  <Button
                    key={page}
                    aria-current={page === currentPage ? "page" : undefined}
                    aria-label={`Page ${page}`}
                    variant={page === currentPage ? "primary" : "subtle"}
                    onPress={() => onPageChange(page)}
                  >
                    {page}
                  </Button>
                ),
              )}
            </PaginationList>
            <Button
              aria-label="Next page"
              className="pagination-link"
              isDisabled={currentPage >= pageCount}
              variant="subtle"
              onPress={() => onPageChange(currentPage + 1)}
            >
              Next
              <IconArrowRight />
            </Button>
          </Pagination>
        ))}
    </div>
  );
}

/**
 * The page numbers a TableFooter shows: all of them up to seven pages,
 * otherwise the first, the last and the ones around the current page.
 */
function pagesToShow(currentPage: number, pageCount: number) {
  const all = Array.from({ length: pageCount }, (_, index) => index + 1);
  if (pageCount <= 7) return all;
  const pages: (number | "gap")[] = [];
  for (const page of all) {
    const isEdge = page === 1 || page === pageCount;
    const isNear = Math.abs(page - currentPage) <= 1;
    if (isEdge || isNear) pages.push(page);
    else if (pages[pages.length - 1] !== "gap") pages.push("gap");
  }
  return pages;
}

/** Figma: "Status region" (5048:8184). Status that changes over time on a details page. */
export type StatusRegionProps = DivProps & {
  /** A StatusBadge. */
  status: ReactNode;
  /** A link or button, e.g. "View history". */
  action?: ReactNode;
};
export function StatusRegion({
  status,
  action,
  className,
  children,
  ...props
}: StatusRegionProps) {
  return (
    <div role="status" {...props} className={clsx(className, "status-region")}>
      {status}
      <div className="status-region-progress">{children}</div>
      {action}
    </div>
  );
}

/**
 * Figma: "Empty state" (5048:8319). Empty or first-run state for a
 * collection. `message` and `details` are the names of Alloy's IssueState.
 */
export type EmptyStateProps = Omit<DivProps, "title"> & {
  /** The heading: what is empty, or what went wrong. */
  message: string;
  /** The line under the heading: what to do about it. */
  details?: string;
  /** Buttons or links under the text. */
  actions?: ReactNode;
};
export function EmptyState({
  message,
  details,
  actions,
  className,
  ...props
}: EmptyStateProps) {
  return (
    <div {...props} className={clsx(className, "empty-state")}>
      <TextContentHeading
        align="center"
        heading={message}
        subheading={details}
      />
      {actions && <div className="empty-state-actions">{actions}</div>}
    </div>
  );
}

/** Figma: "Group item" (5048:8332). One entry in a repeating group on a details page. */
export type GroupItemProps = Omit<DivProps, "title"> & {
  title: ReactNode;
  /** A link or button, e.g. Edit. */
  action?: ReactNode;
};
export function GroupItem({
  title,
  action,
  className,
  children,
  ...props
}: GroupItemProps) {
  return (
    <div {...props} className={clsx(className, "group-item")}>
      <TextStrong>{title}</TextStrong>
      {children}
      {action}
    </div>
  );
}

/**
 * Figma: "List row" (5049:8343). One row in a list inside a SectionCard. The
 * Figma types (Status action, Relationship, Selectable, Failed item, Media,
 * Run, Notification, Setup step) are all this row with different content.
 */
export type ListRowProps = DivProps & {
  /** Content before the label, e.g. a checkbox or a MediaChip. */
  leading?: ReactNode;
  label?: ReactNode;
  /** Secondary text under the label, e.g. a detail or a time. */
  description?: ReactNode;
  /** A button, icon button or link at the end of the row. */
  action?: ReactNode;
  /**
   * Which part takes the free space. `label` (the default) pushes the content
   * to the end of the row. `content` keeps the label narrow and lets the
   * content run from it, as in the Relationship and Failed item rows.
   */
  fill?: "label" | "content";
};
export function ListRow({
  leading,
  label,
  description,
  action,
  fill = "label",
  className,
  children,
  ...props
}: ListRowProps) {
  return (
    <div
      role="listitem"
      {...props}
      className={clsx(className, "list-row", `list-row-fill-${fill}`)}
    >
      {leading}
      <div className="list-row-label">
        {label}
        {description && <TextSmall>{description}</TextSmall>}
      </div>
      {children && <div className="list-row-content">{children}</div>}
      {action}
    </div>
  );
}

/**
 * Figma: "Filter dropdown" (5098:10919). Compact, label-less filter trigger for
 * the FilterBar. Shows the filter name, and "Filter: Value" once a value is
 * applied. The choices are data, in `options`, as on Alloy's Select; an
 * option's `value` is its key (selectedKey, onSelectionChange).
 */
export type FilterDropdownOption = { label: string; value: string };
export type FilterDropdownProps = Omit<
  RACSelectProps<FilterDropdownOption>,
  "children"
> & {
  /** The filter name. */
  label: string;
  /** The choices. */
  options: FilterDropdownOption[];
};
export function FilterDropdown({
  label,
  options,
  className,
  ...props
}: FilterDropdownProps) {
  return (
    <RACSelect<FilterDropdownOption>
      aria-label={label}
      {...props}
      className={clsx(className, "filter-dropdown-container")}
    >
      <RACButton className="filter-dropdown">
        <RACSelectValue className="filter-dropdown-value">
          {({ isPlaceholder, selectedText }) =>
            isPlaceholder ? label : `${label}: ${selectedText}`
          }
        </RACSelectValue>
        <IconChevronDown aria-hidden="true" />
      </RACButton>
      <RACPopover>
        <ListBox items={options}>
          {(option) => (
            <ListBoxItem id={option.value} textValue={option.label}>
              {option.label}
            </ListBoxItem>
          )}
        </ListBox>
      </RACPopover>
    </RACSelect>
  );
}

/**
 * Figma: "Column header" (5152:15224). Label for a table column with its sort
 * state. Unsorted shows a faint down arrow, Ascending an up arrow, Descending a
 * down arrow, and None (not sortable) shows the label only.
 */
export type ColumnHeaderSort = "unsorted" | "ascending" | "descending" | "none";
export type ColumnHeaderProps = Omit<
  ComponentPropsWithoutRef<"span">,
  "children"
> & {
  sort?: ColumnHeaderSort;
  /** The column label. */
  children: ReactNode;
};
export function ColumnHeader({
  sort = "unsorted",
  className,
  children,
  ...props
}: ColumnHeaderProps) {
  return (
    <span
      {...props}
      className={clsx(className, "column-header", `column-header-${sort}`)}
    >
      <TextSmall elementType="span">{children}</TextSmall>
      {sort !== "none" && (
        <span aria-hidden="true" className="column-header-arrow">
          {sort === "ascending" ? <IconArrowUp /> : <IconArrowDown />}
        </span>
      )}
    </span>
  );
}

/**
 * Figma: "Stepper" (5048:8295). Where the person is in a task flow: one
 * StepIndicator per step, joined by connectors. Two to six steps.
 *
 * The props are those of Alloy's ProgressTracker (steps, activeIndex,
 * onStepClick), so a switch to Alloy is a rename of the component. Figma draws
 * three looks: done, current and upcoming. "unlocked" and "locked" both draw
 * as upcoming; a locked step cannot be clicked. Figma's "Current=Done" is every
 * step "completed" with an activeIndex outside the list (-1).
 */
export type StepperStepState = "completed" | "unlocked" | "locked";
export type StepperStep = {
  state: StepperStepState;
  /** Name of the step. Without one the step is read as "Step 2". */
  label?: string;
};
export type StepperProps = Omit<ComponentPropsWithoutRef<"ol">, "children"> & {
  /** The steps, in order, each with its state and name. */
  steps: StepperStep[];
  /** Index of the current step, counted from 0. -1 when no step is current. */
  activeIndex: number;
  /**
   * Called with the index of a step when it is clicked. Leave it out for a
   * stepper that only shows progress.
   */
  onStepClick?: (stepIndex: number) => void;
  /**
   * Figma's "Compact": markers only, joined by short connectors, as in the
   * TaskActionBar. Alloy has no such prop; there a tracker is compact when its
   * steps have no label.
   */
  compact?: boolean;
};
export function Stepper({
  steps,
  activeIndex,
  onStepClick,
  compact = false,
  className,
  ...props
}: StepperProps) {
  const activeStep = steps[activeIndex];
  const allStepsDone =
    !activeStep && steps.every((step) => step.state === "completed");
  const defaultLabel = activeStep
    ? `Step ${activeIndex + 1} of ${steps.length}` +
      (activeStep.label ? `: ${activeStep.label}` : "")
    : allStepsDone
      ? `All ${steps.length} steps done`
      : "Progress";
  return (
    <ol
      aria-label={defaultLabel}
      {...props}
      className={clsx(className, "stepper", compact && "stepper-compact")}
    >
      {steps.map((step, index) => {
        const state =
          index === activeIndex
            ? "current"
            : step.state === "completed"
              ? "complete"
              : "upcoming";
        const indicator = (
          <StepIndicator
            state={state}
            number={index + 1}
            label={step.label ?? `Step ${index + 1}`}
            compact={compact}
            hasLabel={!compact && Boolean(step.label)}
          />
        );
        const isLocked = step.state === "locked";
        return (
          <li
            key={index}
            className={clsx("stepper-step", `stepper-step-${state}`)}
          >
            {onStepClick ? (
              <button
                type="button"
                className="stepper-step-button"
                aria-disabled={isLocked ? true : undefined}
                onClick={isLocked ? undefined : () => onStepClick(index)}
              >
                {indicator}
              </button>
            ) : (
              indicator
            )}
          </li>
        );
      })}
    </ol>
  );
}

/**
 * Figma: "Action bar" (5048:8296). The bar under a form or a task flow step:
 * the way back at the start, the ways forward at the end, primary action last.
 */
export type ActionBarProps = DivProps & {
  /** Buttons at the start, e.g. Back. */
  start?: ReactNode;
  /** Buttons at the end, e.g. Save draft and Continue. */
  end?: ReactNode;
};
export function ActionBar({ start, end, className, ...props }: ActionBarProps) {
  return (
    <div {...props} className={clsx(className, "action-bar")}>
      <div className="action-bar-start">{start}</div>
      <div className="action-bar-end">{end}</div>
    </div>
  );
}

/**
 * Figma: "Drop zone" (5048:8207). A dashed area that takes dropped files (a
 * library upload) or a dropped widget (a dashboard being customized). Put the
 * prompt text and the fallback action inside, e.g. a FileTrigger with a Button.
 */
export type DropZoneProps = Omit<RACDropZoneProps, "children"> & {
  children?: ReactNode;
};
export function DropZone({ className, children, ...props }: DropZoneProps) {
  return (
    <RACDropZone {...props} className={clsx(className, "drop-zone")}>
      {children}
    </RACDropZone>
  );
}
