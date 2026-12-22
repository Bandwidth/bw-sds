/**
 * BUILT FROM FIGMA: NEEDS DESIGN REVIEW
 * Lighthouse organism built from the Atomic page of the bw-sds Figma file
 * (Organisms section). The exports name their Figma component.
 *
 * FOLLOWS A DRAFT. The Figma component is still named "Filter panel (Claude
 * draft, 2026-12-16)". This file builds it as it is drawn today and does not
 * extend it: new group, nested groups and and/or between rules have no design
 * yet.
 */
import clsx from "clsx";
import { Button, DialogModal, TextSmall } from "primitives";
import { ComponentPropsWithoutRef, ReactNode } from "react";
import { Button as RACButton } from "react-aria-components";
import "./filterPanel.css";
import { OverlayPanel, type OverlayPanelProps } from "./OverlayPanel";

/**
 * Figma: "Filter panel (Claude draft, 2026-12-16)" (5162:16492). The filter
 * builder: a side panel that slides in from the left when the Filters button
 * of a FilterBar in builder mode is pressed. Built on OverlayPanel
 * (side panel). The content is a list of FilterRules, then links to add a
 * filter or a group; the footer switches to quick filters and applies.
 *
 * Pass `isOpen` and `onOpenChange` to show it over the page. Without `isOpen`
 * the panel renders in place, for documentation and static layouts.
 */
export type FilterPanelProps = Omit<
  OverlayPanelProps,
  "type" | "heading" | "footer" | "animationDirection"
> & {
  heading?: ReactNode;
  /** FilterRules, one per filter. */
  children?: ReactNode;
  /** Shows the panel over the page when set. Leave undefined to render in place. */
  isOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
  /** Shows the "+ New filter" link. */
  onAddFilter?: () => void;
  addFilterLabel?: string;
  /** Shows the "+ New group" link. */
  onAddGroup?: () => void;
  addGroupLabel?: string;
  /** Shows the link back to the quick filters of the FilterBar. */
  onSwitchToQuick?: () => void;
  switchToQuickLabel?: string;
  onApply?: () => void;
  applyLabel?: string;
  /** Apply is disabled until there is a change to apply. */
  isApplyDisabled?: boolean;
};
export function FilterPanel({
  heading = "Filters",
  isOpen,
  onOpenChange,
  onAddFilter,
  addFilterLabel = "+ New filter",
  onAddGroup,
  addGroupLabel = "+ New group",
  onSwitchToQuick,
  switchToQuickLabel = "Switch to quick filters",
  onApply,
  applyLabel = "Apply",
  isApplyDisabled,
  className,
  children,
  ...props
}: FilterPanelProps) {
  const panel = (
    <OverlayPanel
      {...props}
      type="side-panel"
      animationDirection="left"
      heading={heading}
      className={clsx(className, "filter-panel")}
      footer={
        <>
          {onSwitchToQuick && (
            <RACButton className="link-button" onPress={onSwitchToQuick}>
              {switchToQuickLabel}
            </RACButton>
          )}
          <Button
            className="filter-panel-apply"
            isDisabled={isApplyDisabled}
            onPress={onApply}
          >
            {applyLabel}
          </Button>
        </>
      }
    >
      {children}
      {(onAddFilter || onAddGroup) && (
        <div className="filter-panel-add">
          {onAddFilter && (
            <RACButton className="link-button" onPress={onAddFilter}>
              {addFilterLabel}
            </RACButton>
          )}
          {onAddGroup && (
            <RACButton className="link-button" onPress={onAddGroup}>
              {addGroupLabel}
            </RACButton>
          )}
        </div>
      )}
    </OverlayPanel>
  );
  if (isOpen === undefined) return panel;
  return (
    <DialogModal isOpen={isOpen} onOpenChange={onOpenChange} isDismissable>
      {panel}
    </DialogModal>
  );
}

/**
 * One rule of the FilterPanel ("Filter rule" layer of the draft): a label,
 * the column to filter on, then the condition and the value side by side.
 * Each of the three is a FilterDropdown, or a field where the value is typed.
 */
export type FilterRuleProps = Omit<
  ComponentPropsWithoutRef<"div">,
  "children"
> & {
  /** How the rule joins the ones before it, e.g. "Where" or "And". */
  label?: ReactNode;
  column: ReactNode;
  condition: ReactNode;
  value: ReactNode;
};
export function FilterRule({
  label = "Where",
  column,
  condition,
  value,
  className,
  ...props
}: FilterRuleProps) {
  return (
    <div role="group" {...props} className={clsx(className, "filter-rule")}>
      <TextSmall elementType="span">{label}</TextSmall>
      {column}
      <div className="filter-rule-condition">
        {condition}
        {value}
      </div>
    </div>
  );
}
