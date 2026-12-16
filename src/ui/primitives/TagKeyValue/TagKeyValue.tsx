import clsx from "clsx";
import { IconX } from "icons";
import { ComponentPropsWithoutRef } from "react";
import { PressEvent, Button as RACButton } from "react-aria-components";
import "./tagKeyValue.css";

export type TagKeyValueProps = Omit<
  ComponentPropsWithoutRef<"span">,
  "children"
> & {
  tagKey: string;
  value: string;
  /**
   * When provided, a remove button is shown.
   */
  onRemove?: (e: PressEvent) => void;
};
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
      <span className="tag-key-value-value">{value}</span>
      {onRemove && (
        <RACButton
          className="tag-key-value-remove"
          aria-label={`Remove ${tagKey}: ${value}`}
          onPress={onRemove}
        >
          <IconX size="14" />
        </RACButton>
      )}
    </span>
  );
}
