import clsx from "clsx";
import { IconEdit, IconLink } from "icons";
import { ComponentPropsWithoutRef } from "react";
import "./linkedIndicator.css";

export type LinkedIndicatorProps = ComponentPropsWithoutRef<"span"> & {
  /**
   * `linked` shows where the value comes from. `overridden` means the item was
   * unlinked from its package. `none` means there is no package.
   */
  state?: "linked" | "overridden" | "none";
  /**
   * The package the value comes from. Not used when `state` is `none`.
   */
  packageName?: string;
};
export function LinkedIndicator({
  state = "linked",
  packageName,
  className,
  ...props
}: LinkedIndicatorProps) {
  const classNames = clsx(
    className,
    "linked-indicator",
    `linked-indicator-${state}`,
  );
  return (
    <span {...props} className={classNames}>
      {state === "linked" && (
        <>
          <IconLink />
          Linked to <strong>{packageName}</strong>
        </>
      )}
      {state === "overridden" && (
        <>
          <IconEdit />
          Overridden, unlinked from <strong>{packageName}</strong>
        </>
      )}
      {state === "none" && "No package"}
    </span>
  );
}
