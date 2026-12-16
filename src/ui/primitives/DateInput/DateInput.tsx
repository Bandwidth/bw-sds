import clsx from "clsx";
import { Description, FieldError, Label, SharedFieldProps } from "primitives";
import {
  DateField as RACDateField,
  DateInput as RACDateInput,
  DateSegment as RACDateSegment,
  type DateValue,
  type DateFieldProps as RACDateFieldProps,
} from "react-aria-components";
import "../Input/input.css";
import "./dateInput.css";

export type DateInputFieldProps<T extends DateValue = DateValue> = Omit<
  SharedFieldProps,
  "placeholder"
> &
  RACDateFieldProps<T>;
/**
 * A field for typing a date, segment by segment. Use `DatePickerField` when
 * users should also be able to choose from a calendar.
 */
export function DateInputField<T extends DateValue = DateValue>({
  className,
  label,
  description,
  errorMessage,
  ...props
}: DateInputFieldProps<T>) {
  return (
    <RACDateField className={clsx(className, "field")} {...props}>
      {label && <Label>{label}</Label>}
      <RACDateInput className="input date-input">
        {(segment) => (
          <RACDateSegment segment={segment} className="date-input-segment" />
        )}
      </RACDateInput>
      {description && <Description>{description}</Description>}
      <FieldError>{errorMessage}</FieldError>
    </RACDateField>
  );
}
