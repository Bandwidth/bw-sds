import clsx from "clsx";
import { IconCheck } from "icons";
import { ComponentPropsWithoutRef } from "react";
import "./stepIndicator.css";

export type StepIndicatorProps = Omit<
  ComponentPropsWithoutRef<"div">,
  "children"
> & {
  state?: "complete" | "current" | "upcoming";
  label: string;
  /**
   * The step number, shown unless the step is complete.
   */
  number: number | string;
};
/**
 * One step of a registration flow. A row of these makes the Stepper molecule.
 */
export function StepIndicator({
  state = "upcoming",
  label,
  number,
  className,
  ...props
}: StepIndicatorProps) {
  return (
    <div
      aria-current={state === "current" ? "step" : undefined}
      {...props}
      className={clsx(className, "step-indicator", `step-indicator-${state}`)}
    >
      <span className="step-indicator-marker" aria-hidden="true">
        {state === "complete" ? <IconCheck size="14" /> : number}
      </span>
      <span className="step-indicator-label">{label}</span>
    </div>
  );
}
