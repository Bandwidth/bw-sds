/**
 * BUILT FROM FIGMA: NEEDS DESIGN REVIEW
 * These components did not exist in code. They were built from the Figma
 * components "Calendar" (4333:9262), "Calendar Button" (4333:9359), "Calendar
 * Select Group" (4333:10858), "Calendar Month Field" (4333:10557), "Calendar
 * Year Field" (4333:12221), "Date Picker Field" (4300:6892) and "Date Input
 * Field" (4302:7505) so that Code Connect has something to map to.
 * Check them against the orange "Built by Claude: check these" section on the
 * Atomic page of the SDS Figma file, then remove this notice.
 */
import clsx from "clsx";
import { IconCalendar, IconChevronLeft, IconChevronRight } from "icons";
import {
  Description,
  Field,
  FieldError,
  IconButton,
  Label,
  type SharedFieldProps,
} from "primitives";
import { useContext } from "react";
import {
  Button as RACButton,
  Calendar as RACCalendar,
  CalendarCell as RACCalendarCell,
  CalendarGrid as RACCalendarGrid,
  CalendarGridBody as RACCalendarGridBody,
  CalendarGridHeader as RACCalendarGridHeader,
  CalendarHeaderCell as RACCalendarHeaderCell,
  CalendarStateContext as RACCalendarStateContext,
  DateField as RACDateField,
  DateInput as RACDateInput,
  DatePicker as RACDatePicker,
  DateSegment as RACDateSegment,
  Dialog as RACDialog,
  Group as RACGroup,
  Popover as RACPopover,
  type CalendarCellProps as RACCalendarCellProps,
  type CalendarProps as RACCalendarProps,
  type DateFieldProps as RACDateFieldProps,
  type DatePickerProps as RACDatePickerProps,
  type DateValue as RACDateValue,
} from "react-aria-components";
import "./calendar.css";

/** Figma: "Calendar Button". One day in the Calendar grid. */
export type CalendarButtonProps = RACCalendarCellProps;
export function CalendarButton({ className, ...props }: CalendarButtonProps) {
  return (
    <RACCalendarCell
      {...props}
      className={clsx(className, "calendar-button")}
    />
  );
}

type CalendarSelectProps = {
  "aria-label": string;
  value: number;
  options: { value: number; label: string }[];
  onChange: (value: number) => void;
};
function CalendarSelect({ options, onChange, ...props }: CalendarSelectProps) {
  return (
    <select
      {...props}
      className="calendar-select"
      onChange={(e) => onChange(Number(e.target.value))}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}

/** Figma: "Calendar Month Field". Month select in the Calendar header. Must be rendered inside a Calendar. */
export function CalendarMonthField() {
  const state = useContext(RACCalendarStateContext)!;
  const date = state.focusedDate;
  const formatter = new Intl.DateTimeFormat(undefined, {
    month: "short",
    timeZone: state.timeZone,
  });
  const options = Array.from(
    { length: date.calendar.getMonthsInYear(date) },
    (_, i) => ({
      value: i + 1,
      label: formatter.format(
        date.set({ month: i + 1, day: 1 }).toDate(state.timeZone),
      ),
    }),
  );
  return (
    <CalendarSelect
      aria-label="Month"
      value={date.month}
      options={options}
      onChange={(month) => state.setFocusedDate(date.set({ month }))}
    />
  );
}

/** Figma: "Calendar Year Field". Year select in the Calendar header. Must be rendered inside a Calendar. */
export type CalendarYearFieldProps = {
  /** How many years to offer before and after the focused year. */
  range?: number;
};
export function CalendarYearField({ range = 10 }: CalendarYearFieldProps) {
  const state = useContext(RACCalendarStateContext)!;
  const date = state.focusedDate;
  const options = Array.from({ length: range * 2 + 1 }, (_, i) => {
    const year = date.year - range + i;
    return { value: year, label: String(year) };
  });
  return (
    <CalendarSelect
      aria-label="Year"
      value={date.year}
      options={options}
      onChange={(year) => state.setFocusedDate(date.set({ year }))}
    />
  );
}

/** Figma: "Calendar Select Group". The month and year selects, side by side. */
export function CalendarSelectGroup() {
  return (
    <div className="calendar-select-group">
      <CalendarMonthField />
      <CalendarYearField />
    </div>
  );
}

/** Figma: "Calendar". Month grid with previous and next buttons and month and year selects. */
export type CalendarProps<T extends RACDateValue> = RACCalendarProps<T>;
export function Calendar<T extends RACDateValue>({
  className,
  ...props
}: CalendarProps<T>) {
  return (
    <RACCalendar
      aria-label="Calendar"
      {...props}
      className={clsx(className, "calendar")}
    >
      <header className="calendar-header">
        <IconButton
          slot="previous"
          aria-label="Previous month"
          variant="subtle"
          size="small"
        >
          <IconChevronLeft />
        </IconButton>
        <CalendarSelectGroup />
        <IconButton
          slot="next"
          aria-label="Next month"
          variant="subtle"
          size="small"
        >
          <IconChevronRight />
        </IconButton>
      </header>
      <RACCalendarGrid className="calendar-grid" weekdayStyle="short">
        <RACCalendarGridHeader>
          {(day) => (
            <RACCalendarHeaderCell className="calendar-weekday">
              {day}
            </RACCalendarHeaderCell>
          )}
        </RACCalendarGridHeader>
        <RACCalendarGridBody>
          {(date) => <CalendarButton date={date} />}
        </RACCalendarGridBody>
      </RACCalendarGrid>
    </RACCalendar>
  );
}

/** Figma: "Date Picker Field". A date input that opens a Calendar. */
export type DatePickerFieldProps<T extends RACDateValue> = Omit<
  RACDatePickerProps<T>,
  "children"
> &
  SharedFieldProps;
export function DatePickerField<T extends RACDateValue>({
  className,
  label,
  description,
  errorMessage,
  ...props
}: DatePickerFieldProps<T>) {
  return (
    <RACDatePicker
      {...props}
      className={clsx(className, "date-picker-container")}
    >
      <Field>
        {label && <Label>{label}</Label>}
        {description && <Description>{description}</Description>}
        <RACGroup className="date-picker">
          <RACDateInput className="date-picker-input">
            {(segment) => (
              <RACDateSegment className="date-segment" segment={segment} />
            )}
          </RACDateInput>
          <RACButton className="date-picker-button">
            <IconCalendar />
          </RACButton>
        </RACGroup>
        <FieldError>{errorMessage}</FieldError>
      </Field>
      <RACPopover>
        <RACDialog className="date-picker-dialog">
          <Calendar />
        </RACDialog>
      </RACPopover>
    </RACDatePicker>
  );
}

/** Figma: "Date Input Field". Separate day, month and year inputs. */
export type DateInputFieldProps<T extends RACDateValue> = Omit<
  RACDateFieldProps<T>,
  "children"
> &
  SharedFieldProps;
export function DateInputField<T extends RACDateValue>({
  className,
  label,
  description,
  errorMessage,
  ...props
}: DateInputFieldProps<T>) {
  return (
    <RACDateField
      {...props}
      className={clsx(className, "date-input-container")}
    >
      <Field>
        {label && <Label>{label}</Label>}
        {description && <Description>{description}</Description>}
        <RACDateInput className="date-input">
          {(segment) => (
            <RACDateSegment
              className={clsx(
                "date-segment",
                segment.type === "literal"
                  ? "date-input-literal"
                  : "date-input-box",
              )}
              segment={segment}
            />
          )}
        </RACDateInput>
        <FieldError>{errorMessage}</FieldError>
      </Field>
    </RACDateField>
  );
}
