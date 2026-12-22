/**
 * BUILT FROM FIGMA: NEEDS DESIGN REVIEW
 * These components did not exist in code. They were built from the Lighthouse
 * organisms on the Atomic page of the SDS Figma file (Organisms section) so
 * that Code Connect has something to map to. Each export names its Figma
 * component. Check them against the orange "Built by Claude: check these"
 * section on the Atomic page, then remove this notice.
 */
import clsx from "clsx";
import { IconFilter } from "icons";
import {
  Button,
  Skeleton,
  Table,
  TableCell,
  TableHead,
  type TableProps,
} from "primitives";
import {
  Children,
  ComponentPropsWithoutRef,
  isValidElement,
  ReactElement,
  ReactNode,
} from "react";
import {
  Button as RACButton,
  Column as RACColumn,
  Row as RACRow,
  TableBody as RACTableBody,
  useTableOptions,
  type ColumnProps as RACColumnProps,
} from "react-aria-components";
import "./lighthouse.css";
import { ColumnHeader, SectionHeader } from "./Molecules";

type DivProps = ComponentPropsWithoutRef<"div">;

/**
 * Figma: "Section card" (5050:8422). The building block of details, library,
 * catalog and task flow pages: a SectionHeader and a content slot.
 * Figma "Style" is `variant` here; "Has header" is on when `title` is passed.
 *
 * Alloy: Card with a CardHeader. `title`, `subHeading` and `headerActions`
 * are CardHeader's props.
 */
export type SectionCardProps = Omit<DivProps, "title"> & {
  /**
   * Card pads its content (fields, groups, forms). List lets ListRows or a
   * DataTable run edge to edge.
   */
  variant?: "card" | "list";
  /** Section title. Leave it out for a bare bordered card or list. */
  title?: ReactNode;
  /** Supporting text under the title. */
  subHeading?: ReactNode;
  /** Buttons at the end of the header, e.g. Edit or Add item. */
  headerActions?: ReactNode;
};
export function SectionCard({
  variant = "card",
  title,
  subHeading,
  headerActions,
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
        <SectionHeader
          title={title}
          subtitle={subHeading}
          actions={headerActions}
        />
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
 * Figma: "Object header" (5050:8782). Top of every details page: the Identity
 * slot at the start (account path, then the identity atoms stacked under it)
 * and the Actions slot at the end. Swap the identity atoms per object: a
 * number shows Identifier, Country and a type Tag; a user shows an avatar,
 * name and role.
 */
export type ObjectHeaderProps = DivProps & {
  /** An AccountPath, shown above the identity atoms. */
  path?: ReactNode;
  /** Buttons for the object, primary action last. */
  actions?: ReactNode;
  /** The identity atoms, e.g. Identifier, Country, Tag. They stack. */
  children?: ReactNode;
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
      {actions && <div className="object-header-actions">{actions}</div>}
    </header>
  );
}

/**
 * Figma: "Filter bar" (5160:16485). Filter band above a table, card grid or
 * chart, in one of two modes.
 *
 * `builder` (default): a Filters button, the applied filters as removable
 * TagKeyValue chips next to it, and a clear link. The button opens the
 * FilterPanel, where the filter rules are built.
 *
 * `quick`: a Search plus FilterDropdowns passed as children. The row wraps
 * when the filters do not fit. Applied filters show on a second row.
 */
export type FilterBarProps = DivProps & {
  mode?: "builder" | "quick";
  /** Quick mode: Search, FilterDropdowns and a link to the filter builder. */
  children?: ReactNode;
  /** Removable TagKeyValue chips, one per applied filter. */
  appliedFilters?: ReactNode;
  /** Builder mode: called when the Filters button is pressed. */
  onOpenFilters?: () => void;
  /** Builder mode: whether the FilterPanel is open, for assistive technology. */
  isFiltersOpen?: boolean;
  filtersLabel?: string;
  /** Shows a clear link after the applied filters. */
  onClear?: () => void;
  clearLabel?: string;
};
export function FilterBar({
  mode = "builder",
  appliedFilters,
  onOpenFilters,
  isFiltersOpen,
  filtersLabel = "Filters",
  onClear,
  clearLabel = "Clear all",
  className,
  children,
  ...props
}: FilterBarProps) {
  const applied = appliedFilters && (
    <>
      <div
        role="group"
        aria-label="Applied filters"
        className="filter-bar-applied"
      >
        {appliedFilters}
      </div>
      {onClear && (
        <RACButton className="link-button" onPress={onClear}>
          {clearLabel}
        </RACButton>
      )}
    </>
  );
  return (
    <div
      role="search"
      {...props}
      className={clsx(className, "filter-bar", `filter-bar-${mode}`)}
    >
      {mode === "builder" ? (
        <div className="filter-bar-row">
          <Button
            variant="neutral"
            aria-haspopup="dialog"
            aria-expanded={isFiltersOpen}
            onPress={onOpenFilters}
          >
            <IconFilter />
            {filtersLabel}
          </Button>
          {applied}
        </div>
      ) : (
        <>
          <div className="filter-bar-row filter-bar-filters">{children}</div>
          {applied && <div className="filter-bar-row">{applied}</div>}
        </>
      )}
    </div>
  );
}

/**
 * Figma: "Data table" (5050:8781). The Table primitive inside a bordered
 * surface. Compose it with TableHead, DataTableColumn, TableBody, TableRow
 * and TableCell.
 *
 * Figma "State": Default is the plain table. Loading is `isLoading`: the
 * header stays and the rows are replaced by skeleton rows. Linked is
 * `isLinked`: an embedded collection on a construct, e.g. the numbers linked
 * to a package, where each row shows a LinkedIndicator (linked or overridden).
 *
 * Alloy: Table. `cardFlush` is its prop, and `skeleton` is the prop of its
 * TableBody.
 */
export type DataTableProps = Omit<TableProps, "bleed"> & {
  /** Figma State=Loading. `skeleton.loading` does the same. */
  isLoading?: boolean;
  /**
   * Marks the table as an embedded collection whose rows are linked to, or
   * overridden from, a parent object. The rows carry the LinkedIndicator.
   */
  isLinked?: boolean;
  /**
   * The skeleton shown while loading. `rows` is the number of skeleton rows
   * (default 5). `cols` is the number of skeleton cells per row, not counting
   * the selection column (default: the columns of the TableHead).
   */
  skeleton?: { cols?: number; rows?: number; loading?: boolean };
  /**
   * Removes the table's own border and radius so it reaches the edges of the
   * card around it. "inline" (and `true`) keeps the top and bottom border;
   * "full" removes those too.
   */
  cardFlush?: boolean | "inline" | "full";
};
export function DataTable({
  isLoading: isLoadingProp,
  isLinked,
  skeleton,
  cardFlush,
  className,
  children,
  ...props
}: DataTableProps) {
  const isLoading = isLoadingProp || skeleton?.loading;
  const head = isLoading ? findTableHead(children) : undefined;
  const columns =
    skeleton?.cols !== undefined
      ? Array.from({ length: skeleton.cols }, () => true)
      : ((head && labelledColumns(head)) ?? [true, true, true]);
  const rows = Array.from({ length: skeleton?.rows ?? 5 }, (_, i) => i);
  return (
    <div
      className={clsx(
        className,
        "data-table",
        isLinked && "data-table-linked",
        cardFlush && "data-table-card-flush",
        cardFlush === "full" && "data-table-card-flush-full",
      )}
      aria-busy={isLoading || undefined}
    >
      {!isLoading && <Table {...props}>{children}</Table>}
      {isLoading && head && (
        <Table {...props}>
          {head}
          <RACTableBody>
            {rows.map((row) => (
              <DataTableLoadingRow key={row} columns={columns} />
            ))}
          </RACTableBody>
        </Table>
      )}
      {isLoading && !head && (
        <div className="data-table-loading">
          {rows.map((row) => (
            <div key={row} className="data-table-loading-line">
              {columns.map((_, column) => (
                <Skeleton key={column} />
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

type TableHeadElement = ReactElement<{
  columns?: Iterable<object>;
  children?: ReactNode | ((item: object) => ReactNode);
}>;

/** The TableHead among the DataTable's children, kept while loading. */
function findTableHead(children: ReactNode) {
  return Children.toArray(children).find(
    (child): child is TableHeadElement =>
      isValidElement(child) && child.type === TableHead,
  );
}

/**
 * One entry per column of the TableHead: true when the column has a label.
 * A column without one (e.g. the row actions column) gets no skeleton.
 */
function labelledColumns(head: TableHeadElement) {
  const { columns, children } = head.props;
  if (columns) return Array.from(columns, () => true);
  if (typeof children === "function") return undefined;
  return Children.toArray(children).map(
    (column) =>
      !isValidElement<{ children?: ReactNode }>(column) ||
      column.props.children != null,
  );
}

/** Figma: "Table row" (5049:8536), Type=Loading. One skeleton per column. */
function DataTableLoadingRow({ columns }: { columns: boolean[] }) {
  const { selectionBehavior, allowsDragging } = useTableOptions();
  return (
    <RACRow className="table-row" isDisabled textValue="Loading">
      {allowsDragging && <TableCell />}
      {selectionBehavior === "toggle" && <TableCell />}
      {columns.map((hasLabel, column) => (
        <TableCell key={column}>{hasLabel && <Skeleton />}</TableCell>
      ))}
    </RACRow>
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
          sort={!allowsSorting ? "none" : (sortDirection ?? "unsorted")}
        >
          {children}
        </ColumnHeader>
      )}
    </RACColumn>
  );
}
