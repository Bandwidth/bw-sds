/**
 * BUILT FROM FIGMA: NEEDS DESIGN REVIEW
 * This component did not exist in code. It was built from the Figma component
 * "Skeleton" (node 5025:4944) so that Code Connect has something to map to.
 * Check it against the orange "Built by Claude: check these" section on the
 * Atomic page of the SDS Figma file, then remove this notice.
 */
import clsx from "clsx";
import { ComponentPropsWithoutRef } from "react";
import "./skeleton.css";

export type SkeletonProps = ComponentPropsWithoutRef<"span"> & {
  shape?: "text" | "block" | "circle";
};
/** Loading placeholder for pages, tables and cards. Size it with width and height styles. */
export function Skeleton({
  shape = "text",
  className,
  ...props
}: SkeletonProps) {
  return (
    <span
      aria-hidden="true"
      {...props}
      className={clsx(className, "skeleton", `skeleton-${shape}`)}
    />
  );
}
