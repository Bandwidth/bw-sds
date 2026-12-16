import clsx from "clsx";
import { IconFile, IconPlay } from "icons";
import { ComponentPropsWithoutRef } from "react";
import { PressEvent, Button as RACButton } from "react-aria-components";
import "./mediaChip.css";

export type MediaChipProps = Omit<
  ComponentPropsWithoutRef<"div">,
  "children" | "onPlay"
> & {
  type?: "audio" | "document";
  /**
   * The name users pick from dropdowns.
   */
  alias: string;
  /**
   * Secondary detail, such as duration and format.
   */
  meta?: string;
  /**
   * Called when the play button is pressed. Audio only.
   */
  onPlay?: (e: PressEvent) => void;
};
export function MediaChip({
  type = "audio",
  alias,
  meta,
  onPlay,
  className,
  ...props
}: MediaChipProps) {
  return (
    <div
      {...props}
      className={clsx(className, "media-chip", `media-chip-${type}`)}
    >
      {type === "audio" ? (
        <RACButton
          className="media-chip-icon media-chip-play"
          aria-label={`Play ${alias}`}
          onPress={onPlay}
        >
          <IconPlay />
        </RACButton>
      ) : (
        <span className="media-chip-icon" aria-hidden="true">
          <IconFile />
        </span>
      )}
      <span className="media-chip-text">
        <span className="media-chip-alias">{alias}</span>
        {meta && <span className="media-chip-meta">{meta}</span>}
      </span>
    </div>
  );
}
