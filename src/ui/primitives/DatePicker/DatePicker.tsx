import clsx from "clsx";
import { IconCalendar } from "icons";
import {
  Calendar,
  Description,
  FieldError,
  IconButton,
  Label,
  SharedFieldProps,
} from "primitives";
import {
  DateInput as RACDateInput,
  DatePicker as RACDatePicker,
  DateSegment as RACDateSegment,
  Dialog as RACDialog,
  Group as RACGroup,
  Popover as RACPopover,
  type DateValue,
  type DatePickerProps as RACDatePickerProps,
} from "react-aria-components";
import "../DateInput/dateInput.css";
import "../Input/input.css";
import "./datePicker.css";

export type DatePickerFieldProps<T extends DateValue = DateValue> = Omit<
  SharedFieldProps,
  "placeholder"
> &
  RACDatePickerProps<T>;
/**
 * A date field with a calendar popover. Users can type a date or choose one.
 */
export function DatePickerField<T extends DateValue = DateValue>({
  className,
  label,
  description,
  errorMessage,
  ...props
}: DatePickerFieldProps<T>) {
  return (
    <RACDatePicker className={clsx(className, "field")} {...props}>
      {label && <Label>{label}</Label>}
      <RACGroup className="input date-picker-group">
        <RACDateInput className="date-input date-picker-input">
          {(segment) => (
            <RACDateSegment segment={segment} className="date-input-segment" />
          )}
        </RACDateInput>
        <IconButton
          variant="subtle"
          size="small"
          aria-label="Open calendar"
          className="date-picker-trigger"
        >
          <IconCalendar />
        </IconButton>
      </RACGroup>
      {description && <Description>{description}</Description>}
      <FieldError>{errorMessage}</FieldError>
      <RACPopover className="date-picker-popover">
        <RACDialog className="date-picker-dialog">
          <Calendar />
        </RACDialog>
      </RACPopover>
    </RACDatePicker>
  );
}
