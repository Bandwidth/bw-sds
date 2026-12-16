import clsx from "clsx";
import { IconChevronLeft, IconChevronRight } from "icons";
import { IconButton, SelectField, SelectItem } from "primitives";
import { useContext } from "react";
import {
  CalendarStateContext,
  Calendar as RACCalendar,
  CalendarCell as RACCalendarCell,
  CalendarGrid as RACCalendarGrid,
  CalendarGridBody as RACCalendarGridBody,
  CalendarGridHeader as RACCalendarGridHeader,
  CalendarHeaderCell as RACCalendarHeaderCell,
  Heading as RACHeading,
  RangeCalendar as RACRangeCalendar,
  RangeCalendarStateContext,
  useLocale,
  type DateValue,
  type CalendarCellProps as RACCalendarCellProps,
  type CalendarProps as RACCalendarProps,
  type RangeCalendarProps as RACRangeCalendarProps,
} from "react-aria-components";
import "./calendar.css";

/**
 * A single day in a calendar grid. Must be rendered inside a `Calendar` or
 * `RangeCalendar`.
 */
export type CalendarButtonProps = RACCalendarCellProps;
export function CalendarButton({ className, ...props }: CalendarButtonProps) {
  return (
    <RACCalendarCell
      {...props}
      className={clsx(className, "calendar-button")}
    />
  );
}

export type CalendarMonthFieldProps = {
  /**
   * Month number, 1 to 12.
   */
  value: number;
  onChange: (month: number) => void;
  /**
   * Accessible name for the select.
   */
  label?: string;
  isDisabled?: boolean;
};
export function CalendarMonthField({
  value,
  onChange,
  label = "Month",
  isDisabled,
}: CalendarMonthFieldProps) {
  const { locale } = useLocale();
  const formatter = new Intl.DateTimeFormat(locale, { month: "long" });
  const months = Array.from({ length: 12 }, (_, i) => ({
    id: i + 1,
    name: formatter.format(new Date(2000, i, 1)),
  }));
  return (
    <SelectField
      aria-label={label}
      className="calendar-month-field"
      items={months}
      selectedKey={value}
      isDisabled={isDisabled}
      onSelectionChange={(key) => key != null && onChange(Number(key))}
    >
      {(month) => <SelectItem id={month.id}>{month.name}</SelectItem>}
    </SelectField>
  );
}

export type CalendarYearFieldProps = {
  value: number;
  onChange: (year: number) => void;
  /**
   * First year in the list. Defaults to 100 years before `value`.
   */
  minYear?: number;
  /**
   * Last year in the list. Defaults to 20 years after `value`.
   */
  maxYear?: number;
  label?: string;
  isDisabled?: boolean;
};
export function CalendarYearField({
  value,
  onChange,
  minYear = value - 100,
  maxYear = value + 20,
  label = "Year",
  isDisabled,
}: CalendarYearFieldProps) {
  const years = Array.from({ length: maxYear - minYear + 1 }, (_, i) => ({
    id: minYear + i,
  }));
  return (
    <SelectField
      aria-label={label}
      className="calendar-year-field"
      items={years}
      selectedKey={value}
      isDisabled={isDisabled}
      onSelectionChange={(key) => key != null && onChange(Number(key))}
    >
      {(year) => <SelectItem id={year.id}>{String(year.id)}</SelectItem>}
    </SelectField>
  );
}

/**
 * Month and year selects that drive the surrounding calendar. Must be
 * rendered inside a `Calendar` or `RangeCalendar`.
 */
export function CalendarSelectGroup() {
  const single = useContext(CalendarStateContext);
  const range = useContext(RangeCalendarStateContext);
  const state = single ?? range;
  if (!state) return null;
  const { focusedDate } = state;
  return (
    <div className="calendar-select-group">
      <CalendarMonthField
        value={focusedDate.month}
        onChange={(month) => state.setFocusedDate(focusedDate.set({ month }))}
        isDisabled={state.isDisabled}
      />
      <CalendarYearField
        value={focusedDate.year}
        onChange={(year) => state.setFocusedDate(focusedDate.set({ year }))}
        isDisabled={state.isDisabled}
      />
    </div>
  );
}

function CalendarHeader() {
  return (
    <header className="calendar-header">
      <IconButton
        slot="previous"
        variant="subtle"
        size="small"
        aria-label="Previous month"
      >
        <IconChevronLeft />
      </IconButton>
      <CalendarSelectGroup />
      <IconButton
        slot="next"
        variant="subtle"
        size="small"
        aria-label="Next month"
      >
        <IconChevronRight />
      </IconButton>
      {/* Gives the grid an accessible name that follows the visible month. */}
      <RACHeading className="calendar-heading" />
    </header>
  );
}

function CalendarGridContent() {
  return (
    <RACCalendarGrid className="calendar-grid">
      <RACCalendarGridHeader>
        {(day) => (
          <RACCalendarHeaderCell className="calendar-header-cell">
            {day}
          </RACCalendarHeaderCell>
        )}
      </RACCalendarGridHeader>
      <RACCalendarGridBody>
        {(date) => <CalendarButton date={date} />}
      </RACCalendarGridBody>
    </RACCalendarGrid>
  );
}

export type CalendarProps<T extends DateValue = DateValue> =
  RACCalendarProps<T>;
export function Calendar<T extends DateValue = DateValue>({
  className,
  ...props
}: CalendarProps<T>) {
  return (
    <RACCalendar {...props} className={clsx(className, "calendar")}>
      <CalendarHeader />
      <CalendarGridContent />
    </RACCalendar>
  );
}

export type RangeCalendarProps<T extends DateValue = DateValue> =
  RACRangeCalendarProps<T>;
export function RangeCalendar<T extends DateValue = DateValue>({
  className,
  ...props
}: RangeCalendarProps<T>) {
  return (
    <RACRangeCalendar
      {...props}
      className={clsx(className, "calendar", "calendar-range")}
    >
      <CalendarHeader />
      <CalendarGridContent />
    </RACRangeCalendar>
  );
}
