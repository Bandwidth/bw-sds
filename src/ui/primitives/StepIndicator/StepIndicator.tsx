import clsx from "clsx";
import { IconCheck } from "icons";
import { ComponentPropsWithoutRef } from "react";
import "./stepIndicator.css";

export type StepIndicatorProps = Omit<
  ComponentPropsWithoutRef<"span">,
  "children"
> & {
  state?: "complete" | "current" | "upcoming";
  label: string;
  /**
   * The step number, shown unless the step is complete.
   */
  number: number | string;
  /**
   * The smaller, outlined marker used by the Stepper inside a TaskActionBar.
   */
  compact?: boolean;
  /**
   * Set to false to show the marker only. The label is still read by screen
   * readers.
   */
  hasLabel?: boolean;
};
/**
 * Figma: "Step indicator" (5025:4977). One step of a flow: a numbered marker
 * and its label. A row of these makes the Stepper molecule. It is a span so
 * that the Stepper can put it inside a button.
 */
export function StepIndicator({
  state = "upcoming",
  label,
  number,
  compact = false,
  hasLabel = true,
  className,
  ...props
}: StepIndicatorProps) {
  return (
    <span
      aria-current={state === "current" ? "step" : undefined}
      {...props}
      className={clsx(
        className,
        "step-indicator",
        `step-indicator-${state}`,
        compact && "step-indicator-compact",
      )}
    >
      <span className="step-indicator-marker" aria-hidden="true">
        {state === "complete" ? <IconCheck size="16" /> : number}
      </span>
      {state === "complete" && (
        <span className="step-indicator-hidden">Completed: </span>
      )}
      <span
        className={hasLabel ? "step-indicator-label" : "step-indicator-hidden"}
      >
        {label}
      </span>
    </span>
  );
}
