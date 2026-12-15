/**
 * BUILT FROM FIGMA: NEEDS DESIGN REVIEW
 * This component did not exist in code. It was built from the Figma component
 * "Step indicator" (node 5025:4977) so that Code Connect has something to map to.
 * Check it against the orange "Built by Claude: check these" section on the
 * Atomic page of the SDS Figma file, then remove this notice.
 */
import clsx from "clsx";
import { IconCheck } from "icons";
import { ComponentPropsWithoutRef, ReactNode } from "react";
import "./stepIndicator.css";

export type StepIndicatorProps = Omit<
  ComponentPropsWithoutRef<"span">,
  "children"
> & {
  state?: "complete" | "current" | "upcoming";
  /** The step number. Replaced by a check when the step is complete. */
  number: ReactNode;
  label: ReactNode;
};
/** One step in a guided flow. Line them up to make a Stepper. */
export function StepIndicator({
  state = "upcoming",
  number,
  label,
  className,
  ...props
}: StepIndicatorProps) {
  return (
    <span
      aria-current={state === "current" ? "step" : undefined}
      {...props}
      className={clsx(className, "step-indicator", `step-indicator-${state}`)}
    >
      <span className="step-indicator-marker">
        {state === "complete" ? <IconCheck size="16" /> : number}
      </span>
      <span className="step-indicator-label">{label}</span>
    </span>
  );
}
