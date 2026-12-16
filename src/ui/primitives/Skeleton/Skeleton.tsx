import clsx from "clsx";
import { ComponentPropsWithoutRef } from "react";
import "./skeleton.css";

export type SkeletonProps = Omit<
  ComponentPropsWithoutRef<"span">,
  "children"
> & {
  shape?: "text-line" | "block" | "circle";
};
/**
 * Placeholder shape shown while a page, table or card loads. Hidden from
 * assistive technology; announce loading state on the container instead.
 */
export function Skeleton({
  shape = "text-line",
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
