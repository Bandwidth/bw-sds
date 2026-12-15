/**
 * BUILT FROM FIGMA: NEEDS DESIGN REVIEW
 * These components did not exist in code. They were built from the Lighthouse
 * molecules on the Atomic page of the SDS Figma file (Molecules section) so
 * that Code Connect has something to map to. Each export names its Figma
 * component. Check them against the orange "Built by Claude: check these"
 * section on the Atomic page, then remove this notice.
 */
import clsx from "clsx";
import { FormBox, type FormBoxProps } from "compositions";
import { IconChevronDown, IconGrid } from "icons";
import {
  Button,
  ButtonGroup,
  CheckboxField,
  IconButton,
  InputField,
  ListBox,
  SelectField,
  SelectItem,
  StepIndicator,
  TextareaField,
  TextContentHeading,
  TextHeading,
  TextSmall,
  TextStrong,
  TextTitlePage,
} from "primitives";
import { ComponentPropsWithoutRef, Fragment, ReactNode } from "react";
import {
  Button as RACButton,
  Dialog as RACDialog,
  DialogTrigger as RACDialogTrigger,
  DropZone as RACDropZone,
  FileTrigger as RACFileTrigger,
  Popover as RACPopover,
  Select as RACSelect,
  SelectValue as RACSelectValue,
  type SelectProps as RACSelectProps,
} from "react-aria-components";
import "./lighthouse.css";

type DivProps = ComponentPropsWithoutRef<"div">;

/** Figma: "Page header" (5048:8100). Page title, supporting text and an actions slot. */
export type PageHeaderProps = Omit<DivProps, "title"> & {
  title: ReactNode;
  subtitle?: ReactNode;
  /** Buttons for the page, primary action last. */
  actions?: ReactNode;
};
export function PageHeader({
  title,
  subtitle,
  actions,
  className,
  ...props
}: PageHeaderProps) {
  return (
    <header {...props} className={clsx(className, "page-header")}>
      <div className="page-header-titles">
        <TextTitlePage elementType="h1">{title}</TextTitlePage>
        {subtitle && <TextSmall elementType="p">{subtitle}</TextSmall>}
      </div>
      {actions && <div className="page-header-actions">{actions}</div>}
    </header>
  );
}

/** Figma: "Section header" (5048:8123). Heading for a SectionCard with optional supporting text and actions. */
export type SectionHeaderProps = Omit<DivProps, "title"> & {
  title: ReactNode;
  subtitle?: ReactNode;
  actions?: ReactNode;
};
export function SectionHeader({
  title,
  subtitle,
  actions,
  className,
  ...props
}: SectionHeaderProps) {
  return (
    <div {...props} className={clsx(className, "section-header")}>
      <div className="section-header-titles">
        <TextHeading elementType="h2">{title}</TextHeading>
        {subtitle && <TextSmall elementType="p">{subtitle}</TextSmall>}
      </div>
      {actions && <div className="section-header-actions">{actions}</div>}
    </div>
  );
}

/**
 * Figma: "Field" (5048:8130). A label over any value atom (StatusBadge, Tag,
 * AccountPath, LinkedIndicator). Use PropertyField when the value is plain text.
 * Named ValueField in code because the form primitives already export Field.
 */
export type ValueFieldProps = DivProps & { label: ReactNode };
export function ValueField({
  label,
  className,
  children,
  ...props
}: ValueFieldProps) {
  return (
    <div {...props} className={clsx(className, "value-field")}>
      <TextSmall elementType="span">{label}</TextSmall>
      <div className="value-field-value">{children}</div>
    </div>
  );
}

/** Figma: "Bulk action bar" (5048:8138). Shows when rows are selected in a collection. */
export type BulkActionBarProps = DivProps & {
  /** Selected count text, e.g. "25 numbers selected". */
  count: ReactNode;
  onClear?: () => void;
  clearLabel?: string;
};
export function BulkActionBar({
  count,
  onClear,
  clearLabel = "Clear selection",
  className,
  children,
  ...props
}: BulkActionBarProps) {
  return (
    <div
      role="toolbar"
      aria-label="Bulk actions"
      {...props}
      className={clsx(className, "bulk-action-bar")}
    >
      <TextStrong className="bulk-action-bar-count">{count}</TextStrong>
      <div className="bulk-action-bar-actions">{children}</div>
      {onClear && (
        <RACButton className="link-button" onPress={onClear}>
          {clearLabel}
        </RACButton>
      )}
    </div>
  );
}

/** Figma: "Table footer" (5048:8158). Range of total plus Pagination, under a data table. */
export type TableFooterProps = DivProps & {
  /** Range text, e.g. "1 to 25 of 240". */
  range: ReactNode;
};
export function TableFooter({
  range,
  className,
  children,
  ...props
}: TableFooterProps) {
  return (
    <div {...props} className={clsx(className, "table-footer")}>
      <TextSmall className="table-footer-range">{range}</TextSmall>
      {children}
    </div>
  );
}

/** Figma: "Status region" (5048:8184). Status that changes over time on a details page. */
export type StatusRegionProps = DivProps & {
  /** A StatusBadge. */
  status: ReactNode;
  /** A link or button, e.g. "View history". */
  action?: ReactNode;
};
export function StatusRegion({
  status,
  action,
  className,
  children,
  ...props
}: StatusRegionProps) {
  return (
    <div role="status" {...props} className={clsx(className, "status-region")}>
      {status}
      <div className="status-region-progress">{children}</div>
      {action}
    </div>
  );
}

/** Figma: "Drop zone" (5048:8207). Upload target, or an empty widget slot on a customized dashboard. */
export type DropZoneProps = Omit<DivProps, "onDrop"> & {
  type?: "upload" | "widget";
  message?: ReactNode;
  buttonLabel?: string;
  /** Called with the files that were dropped or chosen. */
  onFiles?: (files: File[]) => void;
};
export function DropZone({
  type = "upload",
  message,
  buttonLabel = "Choose files",
  onFiles,
  className,
  ...props
}: DropZoneProps) {
  if (type === "widget") {
    return (
      <div {...props} className={clsx(className, "drop-zone")}>
        <TextSmall>{message ?? "Drop a widget here"}</TextSmall>
      </div>
    );
  }
  return (
    <RACDropZone
      className={clsx(className, "drop-zone")}
      onDrop={async (e) => {
        const files = await Promise.all(
          e.items
            .filter((item) => item.kind === "file")
            .map((item) =>
              (item as { getFile: () => Promise<File> }).getFile(),
            ),
        );
        onFiles?.(files);
      }}
    >
      <TextSmall>{message ?? "Drop files here, or"}</TextSmall>
      <RACFileTrigger
        allowsMultiple
        onSelect={(list) => onFiles?.(list ? Array.from(list) : [])}
      >
        <Button variant="neutral" size="small">
          {buttonLabel}
        </Button>
      </RACFileTrigger>
    </RACDropZone>
  );
}

/** Figma: "Stepper" (5048:8295). Step indicators joined by connectors, for the task flow template. */
export type StepperProps = Omit<ComponentPropsWithoutRef<"ol">, "children"> & {
  steps: ReactNode[];
  /** Index of the current step, from 0. Pass steps.length when every step is done. */
  current: number;
};
export function Stepper({ steps, current, className, ...props }: StepperProps) {
  return (
    <ol {...props} className={clsx(className, "stepper")}>
      {steps.map((label, i) => (
        <Fragment key={i}>
          {i > 0 && <li aria-hidden="true" className="stepper-connector" />}
          <li className="stepper-step">
            <StepIndicator
              number={i + 1}
              label={label}
              state={
                i < current
                  ? "complete"
                  : i === current
                    ? "current"
                    : "upcoming"
              }
            />
          </li>
        </Fragment>
      ))}
    </ol>
  );
}

/** Figma: "Action bar" (5048:8296). Footer actions for a task flow step or a panel. */
export type ActionBarProps = Omit<DivProps, "children"> & {
  /** Start side, e.g. Back. */
  start?: ReactNode;
  /** End side, e.g. Save draft and Continue. */
  end?: ReactNode;
};
export function ActionBar({ start, end, className, ...props }: ActionBarProps) {
  return (
    <div {...props} className={clsx(className, "action-bar")}>
      <div className="action-bar-side">{start}</div>
      <div className="action-bar-side">{end}</div>
    </div>
  );
}

/** Figma: "Empty state" (5048:8319). Empty or first-run state for a collection. */
export type EmptyStateProps = Omit<DivProps, "title"> & {
  heading: string;
  subheading?: string;
  actions?: ReactNode;
};
export function EmptyState({
  heading,
  subheading,
  actions,
  className,
  ...props
}: EmptyStateProps) {
  return (
    <div {...props} className={clsx(className, "empty-state")}>
      <TextContentHeading
        align="center"
        heading={heading}
        subheading={subheading}
      />
      {actions && <div className="empty-state-actions">{actions}</div>}
    </div>
  );
}

/** Figma: "Group item" (5048:8332). One entry in a repeating group on a details page. */
export type GroupItemProps = Omit<DivProps, "title"> & {
  title: ReactNode;
  /** A link or button, e.g. Edit. */
  action?: ReactNode;
};
export function GroupItem({
  title,
  action,
  className,
  children,
  ...props
}: GroupItemProps) {
  return (
    <div {...props} className={clsx(className, "group-item")}>
      <TextStrong>{title}</TextStrong>
      {children}
      {action}
    </div>
  );
}

/**
 * Figma: "List row" (5049:8343). One row in a list inside a SectionCard. The
 * Figma types (Status action, Relationship, Selectable, Failed item, Media,
 * Run, Notification, Setup step) are all this row with different content.
 */
export type ListRowProps = DivProps & {
  /** Content before the label, e.g. a checkbox, MediaChip or StepIndicator. */
  leading?: ReactNode;
  label?: ReactNode;
  /** Secondary text, e.g. a failure reason or a scope. */
  description?: ReactNode;
  /** A button or icon button at the end of the row. */
  action?: ReactNode;
};
export function ListRow({
  leading,
  label,
  description,
  action,
  className,
  children,
  ...props
}: ListRowProps) {
  return (
    <div role="listitem" {...props} className={clsx(className, "list-row")}>
      {leading}
      <div className="list-row-label">
        {label}
        {description && <TextSmall>{description}</TextSmall>}
      </div>
      {children}
      {action}
    </div>
  );
}

/**
 * Figma: "Filter dropdown" (5098:10919). Compact, label-less filter trigger for
 * the FilterBar. Shows the filter name, and "Filter: Value" once a value is applied.
 */
export type FilterDropdownProps<T extends object> = Omit<
  RACSelectProps<T>,
  "children"
> & {
  /** The filter name. */
  label: string;
  items?: Iterable<T>;
  children: ReactNode | ((item: T) => ReactNode);
};
export function FilterDropdown<T extends object>({
  label,
  items,
  children,
  className,
  ...props
}: FilterDropdownProps<T>) {
  return (
    <RACSelect<T>
      aria-label={label}
      {...props}
      className={clsx(className, "filter-dropdown-container")}
    >
      <RACButton className="filter-dropdown">
        <RACSelectValue className="filter-dropdown-value">
          {({ isPlaceholder, selectedText }) =>
            isPlaceholder ? label : `${label}: ${selectedText}`
          }
        </RACSelectValue>
        <IconChevronDown aria-hidden="true" />
      </RACButton>
      <RACPopover>
        <ListBox items={items}>{children}</ListBox>
      </RACPopover>
    </RACSelect>
  );
}

/** Figma: "App suite" (5010:11162). Icon button that opens the menu of apps in the suite. */
export type AppSuiteProps = {
  "aria-label"?: string;
  /** NavigationButtons for each app. */
  children: ReactNode;
  isOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
};
export function AppSuite({
  "aria-label": ariaLabel = "Switch app",
  children,
  ...props
}: AppSuiteProps) {
  return (
    <RACDialogTrigger {...props}>
      <IconButton aria-label={ariaLabel} variant="subtle">
        <IconGrid />
      </IconButton>
      <RACPopover placement="bottom start">
        <RACDialog aria-label={ariaLabel} className="app-suite-menu">
          {children}
        </RACDialog>
      </RACPopover>
    </RACDialogTrigger>
  );
}

/** Figma: "Form Address" (5010:10782). Address form built from the form primitives. */
export type FormAddressProps = Omit<FormBoxProps, "children"> & {
  states?: string[];
};
export function FormAddress({ states = [], ...props }: FormAddressProps) {
  return (
    <FormBox {...props}>
      <TextHeading elementType="h2">Address</TextHeading>
      <InputField
        name="street"
        label="Street address"
        placeholder="Street address or P.O. Box"
      />
      <InputField
        name="unit"
        label="Unit or suite number"
        placeholder="Apt, suite, unit, building, floor"
      />
      <InputField name="city" label="City" />
      <SelectField name="state" label="State" placeholder="Select">
        {states.map((state) => (
          <SelectItem key={state} id={state}>
            {state}
          </SelectItem>
        ))}
      </SelectField>
      <InputField name="zip" label="ZIP Code" />
      <TextareaField name="note" label="Delivery note" />
      <CheckboxField
        name="save"
        label="Save this address"
        description="Read our T&Cs"
        defaultSelected
      />
      <ButtonGroup align="justify">
        <Button type="submit">Save address</Button>
      </ButtonGroup>
    </FormBox>
  );
}
