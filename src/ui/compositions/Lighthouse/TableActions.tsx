/**
 * BUILT FROM FIGMA: NEEDS DESIGN REVIEW
 * The interactive columns of the Data table: the Table actions row with its
 * More button, and the Columns menu it opens. Built from the Data table's
 * "Interactive columns" property (5050:8781) and "Table action columns"
 * (5806:19846) on the Atomic page of the SDS Figma file. The names follow
 * Alloy's Table: TableActions, TableActionColumns, interactiveColumns,
 * disableColDragging, disableColHiding.
 */
import clsx from "clsx";
import { IconMoreHorizontal, IconMove } from "icons";
import { CheckboxField, IconButton, TextStrong } from "primitives";
import {
  Children,
  ComponentPropsWithoutRef,
  isValidElement,
  ReactNode,
  useContext,
  useId,
} from "react";
import {
  Button as RACButton,
  Dialog as RACDialog,
  DialogTrigger as RACDialogTrigger,
  DropIndicator as RACDropIndicator,
  GridList as RACGridList,
  GridListItem as RACGridListItem,
  Popover as RACPopover,
  useDragAndDrop,
  type DropTarget,
  type Key,
  type DialogTriggerProps as RACDialogTriggerProps,
} from "react-aria-components";
import "./tableActions.css";
import { TableColumnsContext, type TableColumnConf } from "./TableColumns";

/** The text of a label, for the names assistive technology reads. */
function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return `${node}`;
  if (isValidElement<{ children?: ReactNode }>(node)) {
    return textOf(node.props.children);
  }
  if (Array.isArray(node)) return Children.toArray(node).map(textOf).join("");
  return "";
}

/**
 * Moves the dragged columns before or after the target. Locked columns keep
 * their place whatever is dropped around them.
 */
function moveColumns(
  columns: TableColumnConf[],
  keys: Set<Key>,
  target: Key,
  position: "before" | "after" | "on",
) {
  const moving = columns.filter(
    (column) => keys.has(column.index) && !column.locked,
  );
  const rest = columns.filter((column) => !moving.includes(column));
  const targetAt = rest.findIndex((column) => column.index === target);
  if (!moving.length || targetAt < 0) return columns;
  const at = position === "after" ? targetAt + 1 : targetAt;
  const free = [...rest.slice(0, at), ...moving, ...rest.slice(at)].filter(
    (column) => !column.locked,
  );
  let next = 0;
  return columns.map((column) => ({
    ...(column.locked ? column : (free[next++] ?? column)),
    order: column.order,
  }));
}

/**
 * Figma: "Table action columns" (5806:19846). The Columns menu of a DataTable
 * with `interactiveColumns`: one row per column, a drag handle to move it and
 * a checkbox to show or hide it. A locked column (the first column, and any
 * row header) has a disabled checkbox and no handle.
 *
 * The columns come from the DataTable around it (TableColumnsContext), which
 * is Figma's "Columns" slot.
 *
 * Keyboard: Up and Down move between the columns, Right and Left reach the
 * handle and the checkbox of a column. Enter on a handle picks the column
 * up; Up and Down choose where it goes, Enter drops it, Escape cancels.
 *
 * Alloy: TableActionColumns (internal to TableActions), same three props.
 */
export type TableActionColumnsProps = Omit<
  ComponentPropsWithoutRef<"div">,
  "children"
> & {
  /**
   * `true` (default): every column that is not locked can be hidden. An
   * array: only the columns with these indexes can be hidden.
   */
  interactiveColumns?: boolean | number[];
  /** Removes the drag handles: columns cannot be moved. */
  disableColDragging?: boolean;
  /** Removes the checkboxes: columns cannot be hidden. */
  disableColHiding?: boolean;
};
export function TableActionColumns({
  interactiveColumns = true,
  disableColDragging = false,
  disableColHiding = false,
  className,
  ...props
}: TableActionColumnsProps) {
  const context = useContext(TableColumnsContext);
  const tableColumns = context?.tableColumns ?? [];
  const setTableColumns = context?.setTableColumns;
  const headingId = useId();
  const columnName = (column: TableColumnConf) =>
    textOf(column.label) || `Column ${column.index + 1}`;

  // Nothing can be dropped outside a locked column at the start or the end.
  const isOutsideLockedEdge = (target: DropTarget) => {
    if (target.type !== "item") return false;
    const edge =
      tableColumns[
        target.dropPosition === "before" ? 0 : tableColumns.length - 1
      ];
    return !!edge?.locked && edge.index === target.key;
  };
  const { dragAndDropHooks } = useDragAndDrop({
    getItems: (keys) =>
      [...keys].map((key) => {
        const column = tableColumns.find(({ index }) => index === key);
        return { "text/plain": column ? columnName(column) : `${key}` };
      }),
    getDropOperation: (target) =>
      target.type !== "item" ||
      target.dropPosition === "on" ||
      isOutsideLockedEdge(target)
        ? "cancel"
        : "move",
    onReorder: ({ keys, target }) =>
      setTableColumns?.((prev) =>
        moveColumns(prev, keys, target.key, target.dropPosition),
      ),
    renderDropIndicator: (target) => (
      <RACDropIndicator
        target={target}
        className="table-action-columns-drop-indicator"
      />
    ),
  });

  return (
    <div {...props} className={clsx(className, "table-action-columns")}>
      <TextStrong id={headingId} elementType="div">
        Columns
      </TextStrong>
      <RACGridList
        aria-labelledby={headingId}
        className="table-action-columns-list"
        dragAndDropHooks={disableColDragging ? undefined : dragAndDropHooks}
      >
        {tableColumns.map((column) => {
          const name = columnName(column);
          const canHide =
            !column.locked &&
            (!Array.isArray(interactiveColumns) ||
              interactiveColumns.includes(column.index));
          return (
            <RACGridListItem
              key={column.index}
              id={column.index}
              textValue={name}
              isDisabled={column.locked}
              className="table-action-columns-item"
            >
              {/* A locked column keeps the handle's space, as drawn. */}
              {!disableColDragging && (
                <RACButton
                  slot="drag"
                  className="table-action-columns-handle"
                  isDisabled={column.locked}
                >
                  {!column.locked && <IconMove size="20" />}
                </RACButton>
              )}
              {disableColHiding ? (
                <span className="table-action-columns-label">{name}</span>
              ) : (
                <CheckboxField
                  label={name}
                  isSelected={!column.hidden}
                  isDisabled={!canHide}
                  onChange={(isSelected) =>
                    setTableColumns?.((prev) =>
                      prev.map((other) =>
                        other.index === column.index
                          ? { ...other, hidden: !isSelected }
                          : other,
                      ),
                    )
                  }
                />
              )}
            </RACGridListItem>
          );
        })}
      </RACGridList>
    </div>
  );
}

/**
 * Figma: the "Table actions" row of "Data table" (5050:8781) with Interactive
 * columns on. A More button that opens the Columns menu. DataTable renders it
 * when `interactiveColumns` is set; it needs the DataTable around it.
 *
 * Alloy: TableActions, passed to Table's `heading`. Its rows-per-page select
 * and custom actions are not drawn here, so they are not built.
 */
export type TableActionsProps = Omit<RACDialogTriggerProps, "children"> &
  Pick<
    TableActionColumnsProps,
    "interactiveColumns" | "disableColDragging" | "disableColHiding"
  > & { className?: string };
export function TableActions({
  interactiveColumns,
  disableColDragging,
  disableColHiding,
  className,
  ...props
}: TableActionsProps) {
  if (!interactiveColumns) return null;
  return (
    <RACDialogTrigger {...props}>
      <IconButton
        aria-label="Table actions"
        className={className}
        size="small"
        variant="subtle"
      >
        <IconMoreHorizontal />
      </IconButton>
      <RACPopover
        placement="bottom end"
        offset={4}
        className="table-actions-popover"
      >
        <RACDialog aria-label="Table actions" className="table-actions-menu">
          <TableActionColumns
            interactiveColumns={interactiveColumns}
            disableColDragging={disableColDragging}
            disableColHiding={disableColHiding}
          />
        </RACDialog>
      </RACPopover>
    </RACDialogTrigger>
  );
}
