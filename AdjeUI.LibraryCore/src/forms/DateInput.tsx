"use client";

import { useId } from "react";
import { CalendarDays } from "lucide-react";
import { useFieldErrorId, useFieldInvalid, useFieldLabelId } from "./Field";
import { INPUT_SIZES } from "./Input";
import { TimeInput } from "./TimeInput";
import type { ControlSize } from "../controls/Button";
import { Button } from "../controls/Button";
import { Popover } from "../overlays/Popover";
import { Calendar } from "../data/Calendar";
import { calendarKey } from "../data/calendarDays";

// A day (and, with `time`, an hour) picked from the app's own calendar, the same in every browser and OS: the
// trigger looks and measures like Input and Select, the month opens in a Popover (a bottom sheet on a phone), its
// title opens the months and the years, and the hour is two lists (TimeInput). Its value is what the native inputs
// give, so it takes their place as it is: "2026-11-22", or with `time` "2026-11-22T23:59"; "" is none. Days before
// `min`, after `max` or refused by `isDisabled` cannot be picked. Inside a <Field error="…"> it turns red on its own.
//
//   <DateInput value={startsOn} onChange={setStartsOn} />
//   <DateInput value={endsOn} onChange={setEndsOn} min={startsOn} />
//   <DateInput time value={deadline} onChange={setDeadline} clearable />

// "2026-11-22" as a local day (new Date("2026-11-22") would be midnight UTC, the day before in America).
function dayOf(value: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(value);
  return m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : null;
}

export function DateInput({
  value,
  onChange,
  time = false,
  defaultTime = "23:59",
  min,
  max,
  isDisabled,
  clearable = false,
  placeholder = "",
  locale = "en-GB",
  invalid,
  disabled = false,
  size = "md",
  className = "",
}: {
  /** "YYYY-MM-DD", or "YYYY-MM-DDTHH:mm" with `time`; "" for none. */
  value: string;
  onChange: (value: string) => void;
  /** An hour as well as the day. */
  time?: boolean;
  /** The hour a day picked with no hour yet takes. */
  defaultTime?: string;
  /** The first day that can be picked, "YYYY-MM-DD". */
  min?: string;
  /** The last day that can be picked, "YYYY-MM-DD". */
  max?: string;
  /** Any other day that cannot be picked ("YYYY-MM-DD" in, true = not). */
  isDisabled?: (date: string) => boolean;
  /** A "Clear" in the panel, back to "". */
  clearable?: boolean;
  placeholder?: string;
  /** How the date reads on the trigger, and the month's names. */
  locale?: string;
  /** Red border; inside a Field with `error` it is set automatically. */
  invalid?: boolean;
  disabled?: boolean;
  size?: ControlSize;
  /** Classes on the wrapper (usually its width). */
  className?: string;
}) {
  const fieldInvalid = useFieldInvalid();
  const labelId = useFieldLabelId();
  const errorId = useFieldErrorId();
  const bad = invalid ?? fieldInvalid;
  const triggerId = useId();

  const day = dayOf(value);
  const hour = time ? (value.split("T")[1] ?? "").slice(0, 5) : "";
  const shown = day
    ? `${day.toLocaleDateString(locale, { day: "numeric", month: "short", year: "numeric" })}${time && hour ? ` · ${hour}` : ""}`
    : null;
  const off = (key: string) => (!!min && key < min.slice(0, 10)) || (!!max && key > max.slice(0, 10)) || !!isDisabled?.(key);
  const todayKey = calendarKey(new Date());

  const pick = (key: string) => onChange(time ? `${key}T${hour || defaultTime}` : key);

  return (
    <Popover
      align="start"
      width={300}
      className={className}
      trigger={({ open, toggle }) => (
        <button
          type="button"
          aria-haspopup="dialog"
          aria-expanded={open}
          id={triggerId}
          aria-labelledby={labelId ? `${labelId} ${triggerId}` : undefined}
          aria-describedby={errorId}
          aria-invalid={bad || undefined}
          disabled={disabled}
          onClick={toggle}
          className={`flex w-full items-center justify-between gap-2 border bg-[var(--field-bg,var(--background))] text-left transition disabled:cursor-not-allowed disabled:opacity-50 ${INPUT_SIZES[size]} ${
            bad ? "border-[var(--negative)]" : open ? "border-[var(--accent-blue)]" : "border-[var(--border)] hover:border-[var(--accent-blue)]"
          }`}
        >
          <span className={`truncate ${shown ? "" : "text-muted"}`}>{shown ?? placeholder}</span>
          <CalendarDays size={15} className="shrink-0 text-muted" />
        </button>
      )}
    >
      {({ close }) => (
        <div className="flex flex-col gap-3 p-3">
          <Calendar
            compact
            locale={locale}
            defaultMonth={day ?? (min ? dayOf(min) : null) ?? undefined}
            selected={day ? calendarKey(day) : null}
            isDisabled={off}
            onSelect={(key) => {
              pick(key);
              // With an hour to set, the panel stays; a bare day is done.
              if (!time) close();
            }}
          />
          {time && day && (
            <div className="flex items-center justify-between gap-3 text-[13px] text-muted">
              Time
              <TimeInput size="sm" value={hour || defaultTime} onChange={(t) => onChange(`${calendarKey(day)}T${t}`)} />
            </div>
          )}
          <div className="flex items-center justify-between gap-2 border-t border-[var(--border)] pt-2.5">
            <Button
              size="sm"
              variant="ghost"
              disabled={off(todayKey)}
              onClick={() => {
                pick(todayKey);
                if (!time) close();
              }}
            >
              Today
            </Button>
            <div className="flex gap-2">
              {clearable && value && (
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => {
                    onChange("");
                    close();
                  }}
                >
                  Clear
                </Button>
              )}
              {time && (
                <Button size="sm" onClick={close}>
                  Done
                </Button>
              )}
            </div>
          </div>
        </div>
      )}
    </Popover>
  );
}
