/**
 * BUILT FROM FIGMA: NEEDS DESIGN REVIEW
 * Lighthouse organism built from the Atomic page of the bw-sds Figma file
 * (Organisms section). The export names its Figma component.
 */
import clsx from "clsx";
import { IconX } from "icons";
import { IconButton } from "primitives";
import { ReactNode, useId } from "react";
import {
  Dialog as RACDialog,
  type DialogProps as RACDialogProps,
} from "react-aria-components";
import { SectionHeader } from "./Molecules";
import "./overlayPanel.css";

/**
 * Figma: "Overlay panel" (5050:8946). The panel of an overlay: a header with
 * the title and a close button, a content slot and a footer slot.
 *
 * - `side-panel`: a quick view of one item next to the page, e.g. a number
 *   opened from a collection. It fills the height of its container.
 * - `modal`: a short task or a confirmation in the middle of the page.
 * - `flyout`: a small panel anchored to its trigger, e.g. a cart or
 *   notifications.
 *
 * This is the panel itself. To show it over the page, put a `modal` or
 * `side-panel` in a `DialogModal` (the side panel then sits on the edge named
 * by `animationDirection` and slides in from it), and a `flyout` in a
 * `MenuPopover` inside a `DialogTrigger`. Inside any of those the close button
 * closes the overlay; `onClose` is also called.
 */
export type OverlayPanelProps = Omit<RACDialogProps, "children"> & {
  type?: "side-panel" | "modal" | "flyout";
  /**
   * Title of the panel. The name is Alloy's: `heading` on Drawer (Modal
   * calls it `modalHeading`).
   */
  heading: ReactNode;
  /** The Content slot. */
  children?: ReactNode;
  /** The Footer slot: the panel's buttons, primary action last. */
  footer?: ReactNode;
  /** Called when the close button is pressed. */
  onClose?: () => void;
  /** Accessible name of the close button. */
  closeLabel?: string;
  /**
   * Side panel only: the edge it sits on and slides in from, when it is shown
   * in a `DialogModal`.
   */
  animationDirection?: "left" | "right";
};
export function OverlayPanel({
  type = "side-panel",
  heading,
  footer,
  onClose,
  closeLabel = "Close",
  animationDirection = "right",
  className,
  children,
  ...props
}: OverlayPanelProps) {
  const titleId = useId();
  return (
    <RACDialog
      aria-labelledby={titleId}
      {...props}
      className={clsx(
        className,
        "overlay-panel",
        `overlay-panel-${type}`,
        type === "side-panel" && `overlay-panel-from-${animationDirection}`,
      )}
    >
      {({ close }) => (
        <>
          <SectionHeader
            title={<span id={titleId}>{heading}</span>}
            actions={
              <IconButton
                aria-label={closeLabel}
                size="small"
                variant="subtle"
                onPress={() => {
                  onClose?.();
                  close();
                }}
              >
                <IconX />
              </IconButton>
            }
          />
          <div className="overlay-panel-content">{children}</div>
          {footer && <div className="overlay-panel-footer">{footer}</div>}
        </>
      )}
    </RACDialog>
  );
}
