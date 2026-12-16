import clsx from "clsx";
import {
  ProgressBar as RACProgressBar,
  type ProgressBarProps as RACProgressBarProps,
} from "react-aria-components";
import "./progressBar.css";

export type ProgressBarProps = Omit<RACProgressBarProps, "children"> & {
  /**
   * Status text shown under the bar, instead of a time estimate.
   */
  status?: string;
  state?: "in-progress" | "complete" | "failed";
};
export function ProgressBar({
  status,
  state = "in-progress",
  className,
  ...props
}: ProgressBarProps) {
  const value = state === "complete" ? 100 : props.value;
  return (
    <RACProgressBar
      {...props}
      value={value}
      aria-valuetext={status}
      className={clsx(className, "progress-bar", `progress-bar-${state}`)}
    >
      {({ percentage }) => (
        <>
          <div className="progress-bar-track">
            <div
              className="progress-bar-fill"
              style={{ width: `${percentage ?? 0}%` }}
            />
          </div>
          {status && <span className="progress-bar-status">{status}</span>}
        </>
      )}
    </RACProgressBar>
  );
}
