import { clsx } from "clsx";
import { IconChevronDown, IconChevronUp } from "icons";
import { Checkbox } from "primitives";
import { Children, useContext, type ReactNode } from "react";
import {
  Button as RACButton,
  Cell as RACCell,
  Checkbox as RACCheckbox,
  Collection as RACCollection,
  Column as RACColumn,
  Row as RACRow,
  Table as RACTable,
  TableBody as RACTableBody,
  TableHeader as RACTableHeader,
  useTableOptions,
  type CellProps as RACCellProps,
  type ColumnProps as RACColumnProps,
  type RowProps as RACRowProps,
  type TableBodyProps as RACTableBodyProps,
  type TableHeaderProps as RACTableHeaderProps,
  type TableProps as RACTableProps,
} from "react-aria-components";
import "./table.css";
import { TableColumnArrangerContext } from "./TableColumnArranger";

type TableAlign = "start" | "center" | "right";

export type TableProps = RACTableProps & {
  bleed?: boolean;
  dense?: boolean;
  grid?: boolean;
  striped?: boolean;
};
export function Table({
  bleed = false,
  dense = false,
  grid = false,
  striped = false,
  className,
  ...props
}: TableProps) {
  const classNames = clsx(
    className,
    "table",
    bleed && "table-bleed",
    dense && "table-dense",
    grid && "table-grid",
    striped && "table-striped",
  );
  return <RACTable className={classNames} {...props} />;
}

/**
 * The checkbox that selects a row, or every row when it sits in the header.
 * react-aria wires it to the table's selection through the `selection` slot.
 */
function TableSelection() {
  return (
    <RACCheckbox slot="selection" className="checkbox-field table-selection">
      <Checkbox />
    </RACCheckbox>
  );
}

/** The columns or cells of a header or row, as the arranger leaves them. */
function useArrangedColumns<T, C>(
  columns: Iterable<T> | undefined,
  children: C,
): { columns: Iterable<T> | undefined; children: C | ReactNode[] } {
  const arrange = useContext(TableColumnArrangerContext);
  if (!arrange) return { columns, children };
  return {
    columns: columns && arrange(Array.from(columns)),
    children:
      typeof children === "function"
        ? children
        : arrange(Children.toArray(children as ReactNode)),
  };
}

export type TableColumnProps = RACColumnProps & {
  align?: TableAlign;
};
export function TableColumn({
  align = "start",
  className,
  ...props
}: TableColumnProps) {
  const classNames = clsx(className, "table-column", `table-align-${align}`);
  return (
    <RACColumn className={classNames} {...props}>
      {({ allowsSorting, sortDirection }) => (
        <div className={clsx("table-column-inner")}>
          <>
            {props.children}
            {allowsSorting && (
              <span aria-hidden="true" className="sort-indicator">
                {sortDirection === "ascending" ? (
                  <IconChevronUp />
                ) : (
                  <IconChevronDown />
                )}
              </span>
            )}
          </>
        </div>
      )}
    </RACColumn>
  );
}

export type TableBodyProps<T> = RACTableBodyProps<T>;
export function TableBody<T extends object>({
  className,
  ...props
}: TableBodyProps<T>) {
  return <RACTableBody className={className} {...props} />;
}

export type TableHeadProps<T> = RACTableHeaderProps<T>;
export function TableHead<T extends object>({
  className,
  columns,
  children,
  ...props
}: TableHeadProps<T>) {
  const { selectionBehavior, selectionMode, allowsDragging } =
    useTableOptions();
  const classNames = clsx(className, "table-head");
  const arranged = useArrangedColumns(columns, children);
  return (
    <RACTableHeader className={classNames} {...props}>
      {/* Add extra columns for drag and drop and selection. */}
      {allowsDragging && <TableColumn />}
      {selectionBehavior === "toggle" && (
        <TableColumn>
          {selectionMode === "multiple" && <TableSelection />}
        </TableColumn>
      )}
      <RACCollection items={arranged.columns}>
        {arranged.children}
      </RACCollection>
    </RACTableHeader>
  );
}

export type TableRowProps<T> = RACRowProps<T>;
export function TableRow<T extends object>({
  id,
  columns,
  children,
  className,
  ...otherProps
}: TableRowProps<T>) {
  const { selectionBehavior, allowsDragging } = useTableOptions();
  const classNames = clsx(className, "table-row");
  const arranged = useArrangedColumns(columns, children);
  return (
    <RACRow id={id} {...otherProps} className={classNames}>
      {allowsDragging && (
        <TableCell>
          <RACButton slot="drag">≡</RACButton>
        </TableCell>
      )}
      {selectionBehavior === "toggle" && (
        <TableCell>
          <TableSelection />
        </TableCell>
      )}
      <RACCollection items={arranged.columns}>
        {arranged.children}
      </RACCollection>
    </RACRow>
  );
}

export type TableCellProps = RACCellProps & { align?: TableAlign };
export function TableCell({
  align = "start",
  className,
  ...props
}: TableCellProps) {
  const classNames = clsx(className, "table-cell", `table-align-${align}`);
  return <RACCell className={classNames} {...props} />;
}
