import clsx from "clsx";
import { IconCopy } from "icons";
import { IconButton } from "primitives";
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
  /**
   * The element the value is rendered as. Use `h1` where the identifier is
   * the title of the page, as in an ObjectHeader.
   */
  elementType?: "span" | "h1" | "h2" | "h3";
};
/**
 * Figma: "Identifier" (5020:12170). An object's identifier at page title
 * size, with a button that copies it.
 */
export function Identifier({
  value,
  onCopy,
  elementType: Value = "span",
  className,
  ...props
}: IdentifierProps) {
  return (
    <span {...props} className={clsx(className, "identifier")}>
      <Value className="identifier-value">{value}</Value>
      <IconButton
        size="small"
        variant="primary"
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
