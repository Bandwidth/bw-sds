import { createContext } from "react";

/** Figma "State" of a Dashboard widget (5045:7954). */
export type DashboardWidgetState = "default" | "loading" | "empty" | "error";

/**
 * The state every DashboardWidget inside takes unless it sets its own
 * `state`. TemplateDashboard provides it for its `loading` and `empty` states.
 */
export const DashboardWidgetStateContext = createContext<
  DashboardWidgetState | undefined
>(undefined);
