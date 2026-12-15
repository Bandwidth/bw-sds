/**
 * BUILT FROM FIGMA: NEEDS DESIGN REVIEW
 * This component did not exist in code. It was built from the Figma component
 * "Property field" (node 5025:4902) so that Code Connect has something to map to.
 * Check it against the orange "Built by Claude: check these" section on the
 * Atomic page of the SDS Figma file, then remove this notice.
 */
import clsx from "clsx";
import { ComponentPropsWithoutRef, ReactNode } from "react";
import "./propertyField.css";

export type PropertyFieldProps = ComponentPropsWithoutRef<"div"> & {
  /** The setting name. */
  label: ReactNode;
  /** Stack the label above the value, or place them side by side. */
  direction?: "vertical" | "horizontal";
};
/**
 * Read-only label and value. The read view of every setting on overviews and
 * details pages. Children can be text or another atom (StatusBadge, Tag, LinkedIndicator).
 */
export function PropertyField({
  label,
  direction = "vertical",
  className,
  children,
  ...props
}: PropertyFieldProps) {
  return (
    <div
      {...props}
      className={clsx(
        className,
        "property-field",
        `property-field-${direction}`,
      )}
    >
      <span className="property-field-label">{label}</span>
      <span className="property-field-value">{children}</span>
    </div>
  );
}
