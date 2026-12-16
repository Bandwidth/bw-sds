import clsx from "clsx";
import { ComponentPropsWithoutRef, ReactNode } from "react";
import "./propertyField.css";

export type PropertyFieldProps = Omit<
  ComponentPropsWithoutRef<"div">,
  "children"
> & {
  label: string;
  /**
   * The read-only value. Pass a node for formatted values.
   */
  value: ReactNode;
  direction?: "vertical" | "horizontal";
};
/**
 * Read-only counterpart to the input fields, for overview and view-only roles.
 */
export function PropertyField({
  label,
  value,
  direction = "vertical",
  className,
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
      <dt className="property-field-label">{label}</dt>
      <dd className="property-field-value">{value}</dd>
    </div>
  );
}
