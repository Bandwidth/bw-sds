import clsx from "clsx";
import { IconCheck, IconCircle, IconClock, IconLoader, IconX } from "icons";
import { ComponentPropsWithoutRef, ReactNode } from "react";
import "./statusBadge.css";

export type StatusBadgeStatus =
  | "active"
  | "ready"
  | "pending"
  | "provisioning"
  | "failed"
  | "unavailable";

const statusConfig: Record<
  StatusBadgeStatus,
  {
    label: string;
    icon: ReactNode;
  }
> = {
  active: { label: "Active", icon: <IconCheck /> },
  ready: {
    label: "Ready to activate",

    icon: <IconCircle />,
  },
  pending: { label: "Pending", icon: <IconClock /> },
  provisioning: {
    label: "Provisioning",

    icon: <IconLoader />,
  },
  failed: { label: "Failed", icon: <IconX /> },
  unavailable: { label: "Not available", icon: null },
};

export type StatusBadgeProps = Omit<
  ComponentPropsWithoutRef<"span">,
  "children"
> & {
  /**
   * The status. Each status has a fixed icon so it never relies on color alone.
   */
  status?: StatusBadgeStatus;
  /**
   * Overrides the default label for the status.
   */
  children?: ReactNode;
};
export function StatusBadge({
  status = "active",
  children,
  className,
  ...props
}: StatusBadgeProps) {
  const { label, icon } = statusConfig[status];
  return (
    <span
      {...props}
      className={clsx(className, "status-badge", `status-badge-${status}`)}
    >
      {icon}
      {children ?? label}
    </span>
  );
}
