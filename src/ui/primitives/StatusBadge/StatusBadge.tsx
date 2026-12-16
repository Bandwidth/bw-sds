import clsx from "clsx";
import { IconCheck, IconCircle, IconClock, IconLoader, IconX } from "icons";
import { Tag } from "primitives";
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
    scheme: "positive" | "neutral" | "warning" | "brand" | "danger";
    icon: ReactNode;
  }
> = {
  active: { label: "Active", scheme: "positive", icon: <IconCheck /> },
  ready: {
    label: "Ready to activate",
    scheme: "neutral",
    icon: <IconCircle />,
  },
  pending: { label: "Pending", scheme: "warning", icon: <IconClock /> },
  provisioning: {
    label: "Provisioning",
    scheme: "brand",
    icon: <IconLoader />,
  },
  failed: { label: "Failed", scheme: "danger", icon: <IconX /> },
  unavailable: { label: "Not available", scheme: "neutral", icon: null },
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
  const { label, scheme, icon } = statusConfig[status];
  return (
    <Tag
      {...props}
      scheme={scheme}
      variant="secondary"
      className={clsx(className, "status-badge", `status-badge-${status}`)}
    >
      {icon}
      {children ?? label}
    </Tag>
  );
}
