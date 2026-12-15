/**
 * BUILT FROM FIGMA: NEEDS DESIGN REVIEW
 * This component did not exist in code. It was built from the Figma component
 * "Identifier" (node 5020:12170) so that Code Connect has something to map to.
 * Check it against the orange "Built by Claude: check these" section on the
 * Atomic page of the SDS Figma file, then remove this notice.
 */
import clsx from "clsx";
import { IconCopy } from "icons";
import { IconButton, TextCode } from "primitives";
import { ComponentPropsWithoutRef } from "react";
import "./identifier.css";

export type IdentifierProps = Omit<
  ComponentPropsWithoutRef<"span">,
  "children"
> & {
  /** The identifier to show and copy, e.g. an ID or a phone number. */
  value: string;
  /** Called after the value is copied to the clipboard. */
  onCopy?: (value: string) => void;
};
/** A code-styled identifier with a copy button. */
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
        aria-label={`Copy ${value}`}
        size="small"
        variant="primary"
        onPress={() => {
          navigator.clipboard?.writeText(value);
          onCopy?.(value);
        }}
      >
        <IconCopy />
      </IconButton>
    </span>
  );
}
