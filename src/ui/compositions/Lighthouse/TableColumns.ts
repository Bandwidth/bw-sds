/**
 * The state behind the interactive columns of a DataTable: which columns are
 * hidden and in which order they show. DataTable owns it (useTableColumns),
 * TableActionColumns reads and changes it (TableColumnsContext).
 */
import { type TableColumnArranger } from "primitives";
import { createContext, ReactNode, useMemo, useState } from "react";

/** One column of a DataTable, as the Columns menu lists it. Alloy's shape. */
export type TableColumnConf = {
  /** Position of the column in the TableHead as written, from 0. */
  index: number;
  /** The column's label, as written in its header cell. */
  label: ReactNode;
  hidden: boolean;
  /** A locked column cannot be hidden or moved. */
  locked?: boolean;
  /** Position of the column in the table as shown, from 1. */
  order: number;
};

/**
 * What a DataTable with `interactiveColumns` shares with its TableActions.
 * `tableColumns` holds the columns that have a label, in the order they are
 * shown. A column without a label (e.g. the row actions column) is not in
 * it: it is never hidden and keeps its place.
 */
export type TableColumnsContextValue = {
  tableColumns: TableColumnConf[];
  setTableColumns: (
    update:
      | TableColumnConf[]
      | ((prev: TableColumnConf[]) => TableColumnConf[]),
  ) => void;
};
export const TableColumnsContext =
  createContext<TableColumnsContextValue | null>(null);

/** A column of the TableHead, before any hiding or moving. */
export type TableColumnSource = {
  /** Nothing (null, undefined, false) for a column without a label. */
  label: ReactNode;
  locked?: boolean;
};

type StoredColumn = Pick<TableColumnConf, "index" | "hidden">;

const hasLabel = (label: ReactNode) =>
  label != null && typeof label !== "boolean" && label !== "";

/**
 * The labelled columns in the order they are shown. `stored` is what the
 * user arranged; it is dropped when the table's columns are no longer the
 * ones it was made for.
 */
function listColumns(
  sources: TableColumnSource[],
  stored: StoredColumn[],
): TableColumnConf[] {
  const listed = sources.flatMap(({ label }, index) =>
    hasLabel(label) ? [index] : [],
  );
  const isCurrent =
    stored.length === listed.length &&
    listed.every((index) => stored.some((column) => column.index === index));
  const columns = isCurrent
    ? stored
    : listed.map((index) => ({ index, hidden: false }));
  return columns.map(({ index, hidden }, position) => {
    const { label, locked } = sources[index];
    return {
      index,
      label,
      hidden: hidden && !locked,
      locked: locked || undefined,
      // A labelled column takes the place of a labelled column, so a column
      // without a label stays where it was written.
      order: listed[position] + 1,
    };
  });
}

/**
 * The state behind a DataTable's interactive columns. Pass one source per
 * column of the TableHead, or nothing to switch it off. Returns the context
 * for TableActions and the arranger for the table's header and rows.
 */
export function useTableColumns(sources: TableColumnSource[] | undefined) {
  const [stored, setStored] = useState<StoredColumn[]>([]);
  const total = sources?.length ?? 0;
  const tableColumns = sources ? listColumns(sources, stored) : [];

  // The indexes of the columns to show, in the order to show them.
  const shown = Array.from({ length: total }, (_, index) => index)
    .map((index) => {
      const column = tableColumns.find(({ order }) => order === index + 1);
      return column ? (column.hidden ? -1 : column.index) : index;
    })
    .filter((index) => index > -1)
    .join(",");
  const arrange = useMemo<TableColumnArranger>(() => {
    const indexes = shown ? shown.split(",").map(Number) : [];
    // A row that does not have one cell per column (e.g. a cell that spans
    // columns) cannot be arranged, and is left as written.
    return (entries) =>
      entries.length === total ? indexes.map((i) => entries[i]) : entries;
  }, [shown, total]);

  if (!sources) return null;
  const context: TableColumnsContextValue = {
    tableColumns,
    setTableColumns: (update) =>
      setStored((prev) => {
        const next =
          typeof update === "function"
            ? update(listColumns(sources, prev))
            : update;
        return next.map(({ index, hidden }) => ({ index, hidden }));
      }),
  };
  const hiddenCount = tableColumns.filter(({ hidden }) => hidden).length;
  return { context, arrange, hiddenCount };
}
