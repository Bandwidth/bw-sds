import clsx from "clsx";
import { IconCopy } from "icons";
import { IconButton, TextCode } from "primitives";
import { ComponentPropsWithoutRef } from "react";
import "./identifier.css";

export type IdentifierProps = Omit<
  ComponentPropsWithoutRef<"span">,
  "children"
> & {
  /**
   * The identifier, such as an account or order ID.
   */
  value: string;
  /**
   * Called after the value is copied. By default the value is written to the
   * clipboard.
   */
  onCopy?: (value: string) => void;
};
export function Identifier({
  value,
  onCopy,
  className,
  ...props
}: IdentifierProps) {
  return (
    <span {...props} className={clsx(className, "identifier")}>
      <TextCode>{value}</TextCode>
      <IconButton
        size="small"
        variant="subtle"
        aria-label={`Copy ${value}`}
        onPress={() => {
          void navigator.clipboard?.writeText(value);
          onCopy?.(value);
        }}
      >
        <IconCopy />
      </IconButton>
    </span>
  );
}
