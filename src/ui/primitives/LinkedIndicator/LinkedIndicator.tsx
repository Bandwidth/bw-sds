/**
 * BUILT FROM FIGMA: NEEDS DESIGN REVIEW
 * This component did not exist in code. It was built from the Figma component
 * "Linked indicator" (node 5024:4959) so that Code Connect has something to map to.
 * Check it against the orange "Built by Claude: check these" section on the
 * Atomic page of the SDS Figma file, then remove this notice.
 */
import clsx from "clsx";
import { IconEdit3, IconLink } from "icons";
import { ComponentPropsWithoutRef } from "react";
import "./linkedIndicator.css";

export type LinkedIndicatorProps = Omit<
  ComponentPropsWithoutRef<"span">,
  "children"
> & {
  /** Whether the setting comes from a package, was overridden, or has none. */
  state?: "linked" | "overridden" | "none";
  /** Name of the linked package. Not shown when state is "none". */
  packageName?: string;
};
/** Shows whether a setting comes from a linked package, was overridden on this item, or has no package. */
export function LinkedIndicator({
  state = "linked",
  packageName,
  className,
  ...props
}: LinkedIndicatorProps) {
  return (
    <span
      {...props}
      className={clsx(
        className,
        "linked-indicator",
        `linked-indicator-${state}`,
      )}
    >
      {state === "linked" && (
        <>
          <IconLink size="16" />
          <span>Linked to</span>
          <strong className="linked-indicator-package">{packageName}</strong>
        </>
      )}
      {state === "overridden" && (
        <>
          <IconEdit3 size="16" />
          <span>Overridden, unlinked from</span>
          <strong className="linked-indicator-package">{packageName}</strong>
        </>
      )}
      {state === "none" && <span>No package</span>}
    </span>
  );
}
