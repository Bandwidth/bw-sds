/**
 * BUILT FROM FIGMA: NEEDS DESIGN REVIEW
 * This component did not exist in code. It was built from the Figma component
 * "Status badge" (node 5024:4912) so that Code Connect has something to map to.
 * Check it against the orange "Built by Claude: check these" section on the
 * Atomic page of the SDS Figma file, then remove this notice.
 */
import clsx from "clsx";
import { IconCheck, IconCircle, IconClock, IconLoader, IconX } from "icons";
import { ComponentPropsWithoutRef, ReactNode } from "react";
import "./statusBadge.css";

export type StatusBadgeStatus =
  | "active"
  | "ready-to-activate"
  | "pending"
  | "provisioning"
  | "failed"
  | "not-available";

const STATUS: Record<StatusBadgeStatus, { label: string; icon?: ReactNode }> = {
  active: { label: "Active", icon: <IconCheck size="16" /> },
  "ready-to-activate": {
    label: "Ready to activate",
    icon: <IconCircle size="16" />,
  },
  pending: { label: "Pending", icon: <IconClock size="16" /> },
  provisioning: { label: "Provisioning", icon: <IconLoader size="16" /> },
  failed: { label: "Failed", icon: <IconX size="16" /> },
  "not-available": { label: "Not available" },
};

export type StatusBadgeProps = ComponentPropsWithoutRef<"span"> & {
  /** One of the fixed status values. Sets the color, icon and default label. */
  status?: StatusBadgeStatus;
};
/** Fixed status values for services, requirements, users, campaigns, brands and flows. */
export function StatusBadge({
  status = "active",
  className,
  children,
  ...props
}: StatusBadgeProps) {
  return (
    <span
      {...props}
      className={clsx(className, "status-badge", `status-badge-${status}`)}
    >
      {STATUS[status].icon}
      {children ?? STATUS[status].label}
    </span>
  );
}
