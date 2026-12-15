/**
 * BUILT FROM FIGMA: NEEDS DESIGN REVIEW
 * This component did not exist in code. It was built from the Figma component
 * "Tag key:value" (node 5024:4943) so that Code Connect has something to map to.
 * Check it against the orange "Built by Claude: check these" section on the
 * Atomic page of the SDS Figma file, then remove this notice.
 */
import clsx from "clsx";
import { IconX } from "icons";
import { ComponentPropsWithoutRef } from "react";
import {
  Button as RACButton,
  PressEvent as RACPressEvent,
} from "react-aria-components";
import "./tagKeyValue.css";

export type TagKeyValueProps = Omit<
  ComponentPropsWithoutRef<"span">,
  "children"
> & {
  /** The tag key, e.g. "customer". */
  tagKey: string;
  /** The tag value, e.g. "acme". */
  value: string;
  /** Pass a handler to make the tag removable. */
  onRemove?: (e: RACPressEvent) => void;
};
/** Lighthouse tags are key:value pairs. They are labels only and imply no configuration. */
export function TagKeyValue({
  tagKey,
  value,
  onRemove,
  className,
  ...props
}: TagKeyValueProps) {
  return (
    <span {...props} className={clsx(className, "tag-key-value")}>
      <span className="tag-key-value-key">{tagKey}</span>
      <span className="tag-key-value-separator">:</span>
      <span className="tag-key-value-value">{value}</span>
      {onRemove && (
        <RACButton
          className="tag-key-value-remove"
          aria-label={`Remove ${tagKey}:${value}`}
          onPress={onRemove}
        >
          <IconX size="16" />
        </RACButton>
      )}
    </span>
  );
}
