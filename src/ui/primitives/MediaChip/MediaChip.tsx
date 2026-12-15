/**
 * BUILT FROM FIGMA: NEEDS DESIGN REVIEW
 * This component did not exist in code. It was built from the Figma component
 * "Media chip" (node 5025:4920) so that Code Connect has something to map to.
 * Check it against the orange "Built by Claude: check these" section on the
 * Atomic page of the SDS Figma file, then remove this notice.
 */
import clsx from "clsx";
import { IconFile, IconPlay } from "icons";
import { ComponentPropsWithoutRef, ReactNode } from "react";
import {
  Button as RACButton,
  PressEvent as RACPressEvent,
} from "react-aria-components";
import "./mediaChip.css";

export type MediaChipProps = Omit<
  ComponentPropsWithoutRef<"div">,
  "children"
> & {
  /** Audio plays in place, documents open. */
  type?: "audio" | "document";
  /** The media file's alias, e.g. "main-greeting". */
  alias: ReactNode;
  /** Secondary line, e.g. "0:42 · WAV". */
  meta?: ReactNode;
  /** Called when the play or open action is pressed. */
  onAction?: (e: RACPressEvent) => void;
};
/** A media file by its alias. Used in the media library, the media picker and supporting documents. */
export function MediaChip({
  type = "audio",
  alias,
  meta,
  onAction,
  className,
  ...props
}: MediaChipProps) {
  return (
    <div {...props} className={clsx(className, "media-chip")}>
      <RACButton
        className="media-chip-action"
        aria-label={type === "audio" ? "Play" : "Open"}
        onPress={onAction}
      >
        {type === "audio" ? <IconPlay size="16" /> : <IconFile size="16" />}
      </RACButton>
      <span className="media-chip-text">
        <span className="media-chip-alias">{alias}</span>
        {meta && <span className="media-chip-meta">{meta}</span>}
      </span>
    </div>
  );
}
