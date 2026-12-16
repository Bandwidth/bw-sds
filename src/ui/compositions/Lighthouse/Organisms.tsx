/**
 * BUILT FROM FIGMA: NEEDS DESIGN REVIEW
 * These components did not exist in code. They were built from the Lighthouse
 * organisms on the Atomic page of the SDS Figma file (Organisms section) so
 * that Code Connect has something to map to. Each export names its Figma
 * component. Check them against the orange "Built by Claude: check these"
 * section on the Atomic page, then remove this notice.
 */
import clsx from "clsx";
import { Skeleton, Table, type TableProps } from "primitives";
import {
  Column as RACColumn,
  type ColumnProps as RACColumnProps,
} from "react-aria-components";
import { ComponentPropsWithoutRef, ReactNode } from "react";
import "./lighthouse.css";
import { ColumnHeader, SectionHeader } from "./Molecules";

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
