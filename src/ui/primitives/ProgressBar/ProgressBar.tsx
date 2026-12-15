/**
 * BUILT FROM FIGMA: NEEDS DESIGN REVIEW
 * This component did not exist in code. It was built from the Figma component
 * "Progress bar" (node 5025:4960) so that Code Connect has something to map to.
 * Check it against the orange "Built by Claude: check these" section on the
 * Atomic page of the SDS Figma file, then remove this notice.
 */
import clsx from "clsx";
import { ReactNode } from "react";
import {
  ProgressBar as RACProgressBar,
  type ProgressBarProps as RACProgressBarProps,
} from "react-aria-components";
import "./progressBar.css";

export type ProgressBarProps = Omit<RACProgressBarProps, "children"> & {
  state?: "in-progress" | "complete" | "failed";
  /** Status text shown under the bar. Describe the status, not a time estimate. */
  children?: ReactNode;
};
/** Progress with status text. For provisioning and registration that takes minutes or days. */
export function ProgressBar({
  state = "in-progress",
  value,
  className,
  children,
  ...props
}: ProgressBarProps) {
  const resolved = state === "complete" ? 100 : value;
  return (
    <RACProgressBar
      aria-label={typeof children === "string" ? children : "Progress"}
      {...props}
      value={resolved}
      className={clsx(className, "progress-bar", `progress-bar-${state}`)}
    >
      {({ percentage }) => (
        <>
          <span className="progress-bar-track">
            <span
              className="progress-bar-fill"
              style={{ width: `${percentage ?? 0}%` }}
            />
          </span>
          {children && <span className="progress-bar-status">{children}</span>}
        </>
      )}
    </RACProgressBar>
  );
}
