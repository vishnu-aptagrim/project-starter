"use client";

/**
 * Calendar Component — shadcn-style, Base UI compatible
 *
 * All date values are strings. Default format: "dd-MM-yyyy" (e.g. "25-12-2024").
 * Override per component with the `dateFormat` prop (date-fns format tokens).
 *
 * Exports:
 *   <Calendar />                — standalone grid (mode defaults to "single")
 *   <DatePicker />              — single date in a popover
 *   <DateRangePicker />         — range in a popover
 *
 * State types:
 *   single → string | undefined
 *   range  → [string, string | undefined]   (tuple; `to` is undefined mid-selection)
 *
 * Dependencies:
 *   date-fns   >=3.0.0
 *   tailwindcss (via your project config — no extra install)
 */

import * as React from "react";
import {
  format,
  parse,
  isValid,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  addMonths,
  subMonths,
  isSameMonth,
  isSameDay,
  isToday,
  isWithinInterval,
  isBefore,
  isAfter,
} from "date-fns";

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const DEFAULT_FORMAT = "dd-MM-yyyy";
const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"] as const;

// ---------------------------------------------------------------------------
// Internal date utilities
// ---------------------------------------------------------------------------

/** Parse a formatted string → Date. Returns undefined if invalid or empty. */
function parseDate(
  value: string | undefined,
  dateFormat: string,
): Date | undefined {
  if (!value) return undefined;
  const d = parse(value, dateFormat, new Date());
  return isValid(d) ? d : undefined;
}

/** Format a Date → string. */
function fmt(date: Date, dateFormat: string): string {
  return format(date, dateFormat);
}

/** Build the full grid of Date objects (up to 6 rows of 7) for a given month. */
function getCalendarDays(month: Date): Date[] {
  const start = startOfWeek(startOfMonth(month), { weekStartsOn: 0 });
  const end = endOfWeek(endOfMonth(month), { weekStartsOn: 0 });
  return eachDayOfInterval({ start, end });
}

// ---------------------------------------------------------------------------
// cn — tiny clsx substitute
// ---------------------------------------------------------------------------

function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface CalendarSharedProps {
  /**
   * date-fns token string used for both parsing `selected` / boundary props
   * and for the value returned by `onSelect`.
   * @default "dd-MM-yyyy"
   */
  dateFormat?: string;
  /** Return true to disable a given date. */
  disabled?: (date: Date) => boolean;
  /** Earliest selectable date as a formatted string. */
  fromDate?: string;
  /** Latest selectable date as a formatted string. */
  toDate?: string;
  /** Show days belonging to adjacent months. @default true */
  showOutsideDays?: boolean;
  className?: string;
}

export interface CalendarPropsSingle extends CalendarSharedProps {
  /** @default "single" */
  mode?: "single";
  /** Selected date as a formatted string, e.g. "25-12-2024". */
  selected?: string;
  /** Called with the newly selected formatted string, or undefined on deselect. */
  onSelect?: (date: string | undefined) => void;
}

export interface CalendarPropsRange extends CalendarSharedProps {
  mode: "range";
  /**
   * Selected range as a [from, to] tuple of formatted strings.
   * Pass undefined or omit while no range is set.
   */
  selected?: [string, string];
  /**
   * Called on every click:
   *   - First click  → [from, undefined]
   *   - Second click → [from, to]
   */
  onSelect?: (range: [string, string | undefined]) => void;
}

export type CalendarProps = CalendarPropsSingle | CalendarPropsRange;

// ---------------------------------------------------------------------------
// NavButton
// ---------------------------------------------------------------------------

function NavButton({
  direction,
  onClick,
  disabled,
}: {
  direction: "prev" | "next";
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={
        direction === "prev" ? "Go to previous month" : "Go to next month"
      }
      className={cn(
        "inline-flex items-center justify-center w-7 h-7 rounded-md",
        "border border-border bg-transparent text-foreground",
        "hover:bg-accent hover:text-accent-foreground",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        "transition-colors",
        "disabled:opacity-50 disabled:cursor-not-allowed",
      )}
    >
      {direction === "prev" ? (
        <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
          <path
            d="M8.84 2.15a.5.5 0 0 1 .01.707L5.207 7.5l3.643 4.643a.5.5 0 1 1-.78.624l-4-5.1a.5.5 0 0 1 0-.636l4-5.1a.5.5 0 0 1 .77.02Z"
            fill="currentColor"
          />
        </svg>
      ) : (
        <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
          <path
            d="M6.16 2.15a.5.5 0 0 0-.01.707L9.793 7.5 6.15 12.143a.5.5 0 1 0 .78.624l4-5.1a.5.5 0 0 0 0-.636l-4-5.1a.5.5 0 0 0-.77.02Z"
            fill="currentColor"
          />
        </svg>
      )}
    </button>
  );
}

// ---------------------------------------------------------------------------
// DayCell
// ---------------------------------------------------------------------------

interface DayCellProps {
  date: Date;
  isSelected: boolean;
  isRangeStart: boolean;
  isRangeEnd: boolean;
  isInRange: boolean;
  isOutside: boolean;
  isDisabled: boolean;
  isTodayDate: boolean;
  showOutside: boolean;
  onClick: () => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

function DayCell({
  date,
  isSelected,
  isRangeStart,
  isRangeEnd,
  isInRange,
  isOutside,
  isDisabled,
  isTodayDate,
  showOutside,
  onClick,
  onMouseEnter,
  onMouseLeave,
}: DayCellProps) {
  if (isOutside && !showOutside) {
    return <div className="w-9 h-9" aria-hidden />;
  }

  const isEndpoint = isRangeStart || isRangeEnd;

  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      disabled={isDisabled}
      aria-label={format(date, "PPPP")}
      //   aria-selected={isSelected || isRangeStart || isRangeEnd}
      className={cn(
        "relative inline-flex items-center justify-center w-9 h-9 text-sm p-0 border-none",
        "transition-colors duration-100",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1",

        // text colour
        isOutside ? "text-muted-foreground opacity-50" : "text-foreground",

        // disabled
        isDisabled && "opacity-50 cursor-not-allowed",
        !isDisabled && "cursor-pointer",

        // ── single selected ──
        isSelected && !isRangeStart && !isRangeEnd
          ? "bg-primary text-primary-foreground rounded-md hover:bg-primary"
          : "",

        // ── range: start ──
        isRangeStart && !isRangeEnd
          ? "bg-primary text-primary-foreground rounded-l-md rounded-r-none"
          : "",

        // ── range: end ──
        isRangeEnd && !isRangeStart
          ? "bg-primary text-primary-foreground rounded-r-md rounded-l-none"
          : "",

        // ── range: same day start+end ──
        isRangeStart && isRangeEnd
          ? "bg-primary text-primary-foreground rounded-md"
          : "",

        // ── range: middle ──
        isInRange && !isEndpoint
          ? "bg-accent text-accent-foreground rounded-none"
          : "",

        // ── today (not selected/endpoint) ──
        isTodayDate && !isSelected && !isEndpoint
          ? "bg-accent text-accent-foreground font-medium rounded-md"
          : "",

        // ── default hover ──
        !isSelected && !isEndpoint && !isDisabled && !isInRange
          ? "hover:bg-accent hover:text-accent-foreground rounded-md"
          : "",

        // hover on in-range days (keep background, just slightly darker)
        isInRange && !isEndpoint && !isDisabled ? "hover:bg-accent/80" : "",
      )}
    >
      {date.getDate()}
    </button>
  );
}

// ---------------------------------------------------------------------------
// Calendar
// ---------------------------------------------------------------------------

export function Calendar(props: CalendarProps) {
  const {
    dateFormat = DEFAULT_FORMAT,
    disabled: disabledFn,
    fromDate: fromDateStr,
    toDate: toDateStr,
    showOutsideDays = true,
    className,
  } = props;

  const isRange = props.mode === "range";

  // Parse boundary strings (memoised to avoid re-parsing every render)
  const fromDateBound = React.useMemo(
    () => parseDate(fromDateStr, dateFormat),
    [fromDateStr, dateFormat],
  );
  const toDateBound = React.useMemo(
    () => parseDate(toDateStr, dateFormat),
    [toDateStr, dateFormat],
  );

  // Derive initial view month from selection
  const [viewMonth, setViewMonth] = React.useState<Date>(() => {
    if (!isRange) {
      const sel = parseDate(
        (props as CalendarPropsSingle).selected,
        dateFormat,
      );
      return startOfMonth(sel ?? new Date());
    }
    const from = parseDate(
      (props as CalendarPropsRange).selected?.[0],
      dateFormat,
    );
    return startOfMonth(from ?? new Date());
  });

  const [hoverDate, setHoverDate] = React.useState<Date | null>(null);

  const days = getCalendarDays(viewMonth);

  function checkDisabled(date: Date): boolean {
    if (disabledFn?.(date)) return true;
    if (fromDateBound && isBefore(date, fromDateBound)) return true;
    if (toDateBound && isAfter(date, toDateBound)) return true;
    return false;
  }

  function handleDayClick(date: Date) {
    if (checkDisabled(date)) return;

    if (!isRange) {
      const selDate = parseDate(
        (props as CalendarPropsSingle).selected,
        dateFormat,
      );
      const alreadySelected = selDate && isSameDay(date, selDate);
      (props as CalendarPropsSingle).onSelect?.(
        alreadySelected ? undefined : fmt(date, dateFormat),
      );
      return;
    }

    // range mode
    const rangeProps = props as CalendarPropsRange;
    const from = parseDate(rangeProps.selected?.[0], dateFormat);
    const to = parseDate(rangeProps.selected?.[1], dateFormat);

    if (!from || (from && to)) {
      // Start fresh range
      rangeProps.onSelect?.([fmt(date, dateFormat), undefined]);
    } else {
      // Complete the range
      if (isBefore(date, from)) {
        rangeProps.onSelect?.([fmt(date, dateFormat), fmt(from, dateFormat)]);
      } else {
        rangeProps.onSelect?.([fmt(from, dateFormat), fmt(date, dateFormat)]);
      }
    }
  }

  function getDayState(
    date: Date,
  ): Omit<DayCellProps, "date" | "onClick" | "onMouseEnter" | "onMouseLeave"> {
    const isOutside = !isSameMonth(date, viewMonth);
    const isTodayDate = isToday(date);
    const isDisabled = checkDisabled(date);

    if (!isRange) {
      const selDate = parseDate(
        (props as CalendarPropsSingle).selected,
        dateFormat,
      );
      const isSelected = !!selDate && isSameDay(date, selDate);
      return {
        isSelected,
        isRangeStart: false,
        isRangeEnd: false,
        isInRange: false,
        isOutside,
        isDisabled,
        isTodayDate,
        showOutside: showOutsideDays,
      };
    }

    const rangeProps = props as CalendarPropsRange;
    const from = parseDate(rangeProps.selected?.[0], dateFormat);
    const to = parseDate(rangeProps.selected?.[1], dateFormat);

    // Effective end: confirmed `to` OR hover preview
    const effectiveTo: Date | undefined =
      to ??
      (from && hoverDate && !isBefore(hoverDate, from) ? hoverDate : undefined);

    const isRangeStart = !!from && isSameDay(date, from);
    const isRangeEnd = !!effectiveTo && isSameDay(date, effectiveTo);
    const isInRange =
      !!from &&
      !!effectiveTo &&
      !isSameDay(from, effectiveTo) &&
      isWithinInterval(date, { start: from, end: effectiveTo }) &&
      !isSameDay(date, from) &&
      !isSameDay(date, effectiveTo);

    return {
      isSelected: isRangeStart || isRangeEnd,
      isRangeStart,
      isRangeEnd,
      isInRange,
      isOutside,
      isDisabled,
      isTodayDate,
      showOutside: showOutsideDays,
    };
  }

  const prevDisabled = fromDateBound
    ? !isAfter(viewMonth, startOfMonth(fromDateBound))
    : false;
  const nextDisabled = toDateBound
    ? !isBefore(viewMonth, startOfMonth(toDateBound))
    : false;

  return (
    <div
      className={cn(
        "p-3 w-70 select-none border border-white rounded-md",
        className,
      )}
      role="application"
      aria-label="Calendar"
    >
      {/* Month header */}
      <div className="flex items-center justify-between px-1 mb-2">
        <NavButton
          direction="prev"
          onClick={() => setViewMonth((m) => subMonths(m, 1))}
          disabled={prevDisabled}
        />
        <span className="text-sm font-medium text-foreground">
          {format(viewMonth, "MMMM yyyy")}
        </span>
        <NavButton
          direction="next"
          onClick={() => setViewMonth((m) => addMonths(m, 1))}
          disabled={nextDisabled}
        />
      </div>

      {/* Day grid */}
      <div className="grid grid-cols-7 gap-0.5 justify-items-center">
        {/* Weekday headers */}
        {WEEKDAYS.map((d) => (
          <div
            key={d}
            className="flex items-center justify-center w-9 h-8 text-[0.8rem] font-normal text-muted-foreground"
          >
            {d}
          </div>
        ))}

        {/* Day cells */}
        {days.map((date) => {
          const state = getDayState(date);
          return (
            <DayCell
              key={date.toISOString()}
              date={date}
              {...state}
              onClick={() => handleDayClick(date)}
              onMouseEnter={() => setHoverDate(date)}
              onMouseLeave={() => setHoverDate(null)}
            />
          );
        })}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// CalendarIcon
// ---------------------------------------------------------------------------

function CalendarIcon() {
  return (
    <svg
      className="shrink-0 opacity-70 w-4 h-4"
      viewBox="0 0 15 15"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M4.5 1a.5.5 0 0 1 .5.5V2h5v-.5a.5.5 0 0 1 1 0V2h1.5A1.5 1.5 0 0 1 14 3.5v9A1.5 1.5 0 0 1 12.5 14h-10A1.5 1.5 0 0 1 1 12.5v-9A1.5 1.5 0 0 1 2.5 2H4v-.5a.5.5 0 0 1 .5-.5ZM5 3H2.5a.5.5 0 0 0-.5.5V5h11V3.5a.5.5 0 0 0-.5-.5H10v.5a.5.5 0 0 1-1 0V3H6v.5a.5.5 0 0 1-1 0V3Zm-3 3v6.5a.5.5 0 0 0 .5.5h10a.5.5 0 0 0 .5-.5V6H2Z"
        fill="currentColor"
      />
    </svg>
  );
}

// ---------------------------------------------------------------------------
// PickerTrigger — shared trigger button
// ---------------------------------------------------------------------------

function PickerTrigger({
  label,
  isPlaceholder,
  open,
  onClick,
}: {
  label: string;
  isPlaceholder: boolean;
  open: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-haspopup="dialog"
      aria-expanded={open}
      className={cn(
        "inline-flex items-center gap-2 h-9 px-3 w-70 justify-start",
        "rounded-md border border-input bg-background text-sm font-normal",
        "hover:bg-accent hover:text-accent-foreground",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        "transition-colors",
        isPlaceholder ? "text-muted-foreground" : "text-foreground",
      )}
    >
      <CalendarIcon />
      <span className="truncate">{label}</span>
    </button>
  );
}

// ---------------------------------------------------------------------------
// PopoverPanel
// ---------------------------------------------------------------------------

function PopoverPanel({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-popover border border-border rounded-lg shadow-md z-50 overflow-hidden">
      {children}
    </div>
  );
}

// ---------------------------------------------------------------------------
// FloatingAnchor — click-outside + Escape dismiss
// ---------------------------------------------------------------------------

function FloatingAnchor({
  children,
  onClose,
}: {
  children: React.ReactNode;
  onClose: () => void;
}) {
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    function onPointerDown(e: PointerEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  return (
    <div ref={ref} className="absolute top-[calc(100%+8px)] left-0 z-50">
      {children}
    </div>
  );
}

// ---------------------------------------------------------------------------
// DatePicker
// ---------------------------------------------------------------------------

export interface DatePickerProps {
  /** Controlled value as formatted string, e.g. "25-12-2024". */
  value?: string;
  /** Called with the new formatted string, or undefined when deselected. */
  onChange?: (date: string | undefined) => void;
  placeholder?: string;
  /**
   * date-fns format used for parsing `value` and for the value passed to `onChange`.
   * @default "dd-MM-yyyy"
   */
  dateFormat?: string;
  /**
   * Separate display format shown in the trigger button label.
   * Falls back to `dateFormat` when not provided.
   */
  displayFormat?: string;
  disabled?: (date: Date) => boolean;
  fromDate?: string;
  toDate?: string;
  className?: string;
}

export function DatePicker({
  value,
  onChange,
  placeholder = "Pick a date",
  dateFormat = DEFAULT_FORMAT,
  displayFormat,
  disabled,
  fromDate,
  toDate,
  className,
}: DatePickerProps) {
  const [open, setOpen] = React.useState(false);

  const labelFmt = displayFormat ?? dateFormat;
  const parsed = parseDate(value, dateFormat);
  const label = parsed ? fmt(parsed, labelFmt) : placeholder;

  return (
    <div className={cn("relative inline-block", className)}>
      <PickerTrigger
        label={label}
        isPlaceholder={!value}
        open={open}
        onClick={() => setOpen((o) => !o)}
      />
      {open && (
        <FloatingAnchor onClose={() => setOpen(false)}>
          <PopoverPanel>
            <Calendar
              mode="single"
              selected={value}
              dateFormat={dateFormat}
              disabled={disabled}
              fromDate={fromDate}
              toDate={toDate}
              onSelect={(d) => {
                onChange?.(d);
                setOpen(false);
              }}
            />
          </PopoverPanel>
        </FloatingAnchor>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// DateRangePicker
// ---------------------------------------------------------------------------

export interface DateRangePickerProps {
  /** Controlled value as a [from, to] tuple. Both strings must match `dateFormat`. */
  value?: [string, string];
  /**
   * Called on every selection:
   *   [from, undefined]  — after first click (mid-selection)
   *   [from, to]         — after second click (range complete)
   */
  onChange?: (range: [string, string | undefined]) => void;
  placeholder?: string;
  /**
   * date-fns format used for parsing `value` and returned values.
   * @default "dd-MM-yyyy"
   */
  dateFormat?: string;
  /**
   * Display format for the trigger button label.
   * @default "LLL dd, y"
   */
  displayFormat?: string;
  disabled?: (date: Date) => boolean;
  fromDate?: string;
  toDate?: string;
  className?: string;
}

export function DateRangePicker({
  value,
  onChange,
  placeholder = "Pick a date range",
  dateFormat = DEFAULT_FORMAT,
  displayFormat = "LLL dd, y",
  disabled,
  fromDate,
  toDate,
  className,
}: DateRangePickerProps) {
  const [open, setOpen] = React.useState(false);

  const fromParsed = parseDate(value?.[0], dateFormat);
  const toParsed = parseDate(value?.[1], dateFormat);

  let label = placeholder;
  if (fromParsed && toParsed) {
    label = `${fmt(fromParsed, displayFormat)} – ${fmt(toParsed, displayFormat)}`;
  } else if (fromParsed) {
    label = `${fmt(fromParsed, displayFormat)} – pick end date`;
  }

  function handleRangeSelect(range: [string, string | undefined]) {
    onChange?.(range);
    // Close only when the range is complete
    if (range[0] && range[1]) setOpen(false);
  }

  return (
    <div className={cn("relative inline-block", className)}>
      <PickerTrigger
        label={label}
        isPlaceholder={!value?.[0]}
        open={open}
        onClick={() => setOpen((o) => !o)}
      />
      {open && (
        <FloatingAnchor onClose={() => setOpen(false)}>
          <PopoverPanel>
            <Calendar
              mode="range"
              selected={value}
              dateFormat={dateFormat}
              disabled={disabled}
              fromDate={fromDate}
              toDate={toDate}
              onSelect={handleRangeSelect}
            />
          </PopoverPanel>
        </FloatingAnchor>
      )}
    </div>
  );
}
