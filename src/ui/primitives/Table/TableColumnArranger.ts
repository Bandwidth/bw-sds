import { createContext } from "react";

/**
 * Lets a parent hide and reorder the columns of the tables inside it, e.g.
 * DataTable with `interactiveColumns`. The function gets one entry per column
 * of a header or a row, in the order they were written, and returns the
 * entries to render. Without a provider TableHead and TableRow render what
 * they are given. It reaches every TableHead and TableRow below the provider,
 * so a provider with `null` switches it off for a table nested in a cell.
 */
export type TableColumnArranger = <T>(entries: T[]) => T[];
export const TableColumnArrangerContext =
  createContext<TableColumnArranger | null>(null);
