/**
 * BUILT FROM FIGMA: NEEDS DESIGN REVIEW
 * These components did not exist in code. They were built from the Lighthouse
 * organisms on the Atomic page of the SDS Figma file (Organisms section) so
 * that Code Connect has something to map to. Each export names its Figma
 * component. Check them against the orange "Built by Claude: check these"
 * section on the Atomic page, then remove this notice.
 */
import clsx from "clsx";
import {
  Button,
  Link,
  ListBoxItem,
  Skeleton,
  Table,
  TextSmall,
  type TableProps,
} from "primitives";
import {
  type Key,
  Column as RACColumn,
  type ColumnProps as RACColumnProps,
} from "react-aria-components";
import { ComponentPropsWithoutRef, ReactNode, useState } from "react";
import "./lighthouse.css";
import { ColumnHeader, FilterDropdown, SectionHeader } from "./Molecules";

type DivProps = ComponentPropsWithoutRef<"div">;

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
 * Figma: "Filter bar" (set 5160:16485). Filter band above a table, card grid
 * or chart. Two modes:
 * - "builder" (default): a generic filter builder. Pick a column, a condition
 *   and a value, add more filters or groups, then Apply.
 * - "quick": Search plus FilterDropdowns, and an optional row of applied filters.
 * A link in each mode switches to the other. The builder's Condition options
 * and the "+ New filter" / "+ New group" behavior are guesses, pending review.
 */
export type FilterBarMode = "builder" | "quick";
export type FilterBuilderFilter = {
  column: string;
  condition: string;
  value: string;
};
export type FilterBarProps = Omit<DivProps, "onChange"> & {
  /** Controlled mode. Leave out to let the bar manage it. */
  mode?: FilterBarMode;
  /** Starting mode when uncontrolled. Defaults to the builder. */
  defaultMode?: FilterBarMode;
  onModeChange?: (mode: FilterBarMode) => void;
  /** Quick mode: removable TagKeyValue chips and a clear link, shown under the filters. */
  appliedFilters?: ReactNode;
  /** Builder mode: options for the Column, Condition and Value dropdowns. */
  columns?: string[];
  conditions?: string[];
  values?: string[];
  /** Builder mode: called once per filter row when Apply is pressed. */
  onApply?: (filter: FilterBuilderFilter) => void;
};
export function FilterBar({
  mode: modeProp,
  defaultMode = "builder",
  onModeChange,
  appliedFilters,
  columns = ["Column one", "Column two"],
  conditions = ["Is", "Is not", "Contains"],
  values = ["Value one", "Value two"],
  onApply,
  className,
  children,
  ...props
}: FilterBarProps) {
  const [innerMode, setInnerMode] = useState<FilterBarMode>(defaultMode);
  const mode = modeProp ?? innerMode;
  const switchTo = (next: FilterBarMode) => {
    setInnerMode(next);
    onModeChange?.(next);
  };
  type Row = { column: Key | null; condition: Key | null; value: Key | null };
  const emptyRow: Row = { column: null, condition: null, value: null };
  const [rows, setRows] = useState<Row[]>([emptyRow]);
  const setField = (index: number, field: keyof Row, key: Key | null) =>
    setRows((current) =>
      current.map((row, i) => (i === index ? { ...row, [field]: key } : row)),
    );
  const isComplete = (row: Row) =>
    row.column !== null && row.condition !== null && row.value !== null;
  const complete = rows.every(isComplete);
  const switchLink = (label: string, next: FilterBarMode) => (
    <Link
      href="#"
      onClick={(event) => {
        event.preventDefault();
        switchTo(next);
      }}
    >
      {label}
    </Link>
  );
  const addLink = (label: string) => (
    <Link
      href="#"
      onClick={(event) => {
        event.preventDefault();
        setRows((current) => [...current, emptyRow]);
      }}
    >
      {label}
    </Link>
  );
  const dropdown = (
    label: string,
    options: string[],
    selected: Key | null,
    onChange: (key: Key | null) => void,
  ) => (
    <FilterDropdown
      label={label}
      selectedKey={selected}
      onSelectionChange={(key) => onChange(key)}
      className="filter-builder-dropdown"
    >
      {options.map((option) => (
        <ListBoxItem key={option} id={option}>
          {option}
        </ListBoxItem>
      ))}
    </FilterDropdown>
  );

  if (mode === "quick") {
    return (
      <div role="search" {...props} className={clsx(className, "filter-bar")}>
        <div className="filter-bar-filters">
          {children}
          {switchLink("Switch to filter builder", "builder")}
        </div>
        {appliedFilters && (
          <div className="filter-bar-applied">{appliedFilters}</div>
        )}
      </div>
    );
  }
  return (
    <div role="search" {...props} className={clsx(className, "filter-bar")}>
      <div className="filter-builder">
        {rows.map((row, i) => (
          <div key={i} className="filter-builder-row">
            <TextSmall elementType="span" className="filter-builder-where">
              {i === 0 ? "Where" : "And"}
            </TextSmall>
            {dropdown("Column", columns, row.column, (k) =>
              setField(i, "column", k),
            )}
            {dropdown("Condition", conditions, row.condition, (k) =>
              setField(i, "condition", k),
            )}
            {dropdown("Value", values, row.value, (k) =>
              setField(i, "value", k),
            )}
          </div>
        ))}
        <div className="filter-builder-add">
          {addLink("+ New filter")}
          {addLink("+ New group")}
        </div>
      </div>
      <div className="filter-builder-footer">
        {switchLink("Switch to quick filters", "quick")}
        <Button
          isDisabled={!complete}
          onPress={() =>
            complete &&
            rows.forEach((row) =>
              onApply?.({
                column: String(row.column),
                condition: String(row.condition),
                value: String(row.value),
              }),
            )
          }
        >
          Apply
        </Button>
      </div>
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
  /** Number of skeleton cells per loading row. Add one for the extra column. */
  loadingColumns?: number;
};
export function DataTable({
  isLoading,
  loadingRows = 5,
  loadingColumns = 3,
  className,
  ...props
}: DataTableProps) {
  return (
    <div className={clsx(className, "data-table")} aria-busy={isLoading}>
      {isLoading ? (
        <div className="data-table-loading">
          {Array.from({ length: loadingRows }, (_, i) => (
            <div key={i} className="data-table-loading-row">
              {Array.from({ length: loadingColumns }, (_, j) => (
                <Skeleton key={j} />
              ))}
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
 * Header cell for a DataTable. Shows a ColumnHeader (Figma "Column header")
 * whose sort state follows the table's sort descriptor. Set allowsSorting to
 * make the column sortable. For the optional extra column, pass width={120}.
 */
export type DataTableColumnProps = Omit<
  RACColumnProps,
  "children" | "width"
> & {
  children: ReactNode;
  /** Fixed width in pixels, e.g. 120 for the extra column. */
  width?: number;
};
export function DataTableColumn({
  width,
  className,
  children,
  ...props
}: DataTableColumnProps) {
  return (
    <RACColumn
      {...props}
      style={width ? { width, minWidth: width } : undefined}
      className={clsx(className, "table-column", "table-align-start")}
    >
      {({ allowsSorting, sortDirection }) => (
        <ColumnHeader
          sort={
            !allowsSorting ? "none" : (sortDirection ?? "unsorted")
          }
        >
          {children}
        </ColumnHeader>
      )}
    </RACColumn>
  );
}
