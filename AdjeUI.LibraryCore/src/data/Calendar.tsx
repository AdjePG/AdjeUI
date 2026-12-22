"use client";

import { useState, type CSSProperties, type MouseEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { IconButton } from "../controls/IconButton";
import { Skeleton, TextSkeleton } from "../primitives/Skeleton";
import { bandsFill, calendarKey, firstOfMonth, monthGrid, tint, type CalendarBand } from "./calendarDays";

// A month, Monday first, always six weeks (42 cells) so moving between months
// never moves what is under it. The neighbouring months' days are dimmed and
// carry no data. Every cell is the same template: its number (bold, centred)
// on top, whatever the caller puts in `content` in the middle, and badges
// (small dots) along the bottom. A day can be filled with one colour or with
// stacked bands, and can have a `tooltip`: a card that follows the pointer, as
// a chart's does, holding whatever the caller puts in it. Today wears a ring in the gradient's lighter colour,
// the selected day one in the app's colour. An optional legend explains the
// colours (swatches) and the badges (dots). It sizes its type by its own width
// (styles in theme.css, `.calendar`) and is never narrower than 18 rem.
//
//   <Calendar
//     days={[{ date: "2026-11-02", content: "8 h", color: palette("blue", 500), tooltip: "2 shifts" }]}
//     selected={day} onSelect={setDay}
//   />

export type CalendarBadge = { color: string; label: string };

export type CalendarDay = {
  /** The day, as "YYYY-MM-DD" (local; see `calendarKey`). */
  date: string;
  /** What goes in the middle of the cell, centred: "8 h", a count, two short lines… */
  content?: ReactNode;
  /** Fills the cell (at `fill` %). */
  color?: string;
  /** Fills the cell with stacked bands instead of one colour. */
  bands?: CalendarBand[];
  badges?: CalendarBadge[];
  /** What a card that follows the pointer over the day shows: anything (CalendarTipRow lines, a chart, a list…). */
  tooltip?: ReactNode;
};

export type CalendarLegendItem = {
  label: string;
  color: string;
  /** "swatch" (a cell's colour, the default) or "dot" (a badge). */
  kind?: "swatch" | "dot";
};

/**
 * A line of a day's tooltip: its picture (an `icon` on a wash of `color`, or a dot in it), what it is with an
 * optional second line (`detail`), and a short value at the end ("23:59").
 */
export function CalendarTipRow({ color, icon, label, detail, value }: { color?: string; icon?: ReactNode; label: ReactNode; detail?: ReactNode; value?: ReactNode }) {
  return (
    <div className="flex items-center gap-2.5">
      {icon ? (
        <span
          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg"
          style={{ background: `color-mix(in srgb, ${color ?? "var(--accent-blue)"} 18%, transparent)`, color: color ?? "var(--accent-blue)" }}
        >
          {icon}
        </span>
      ) : (
        color && <span className="calendar__badge shrink-0" style={{ "--calendar-badge": color } as CSSProperties} />
      )}
      <span className="flex min-w-0 max-w-56 flex-col">
        <span className="truncate font-semibold">{label}</span>
        {detail != null && <span className="truncate text-xs text-muted">{detail}</span>}
      </span>
      {value != null && <span className="ml-auto pl-4 text-xs font-semibold tabular-nums text-muted">{value}</span>}
    </div>
  );
}

/**
 * A Calendar before it can show its month: the arrows' place (32px, as IconButton), the month's name, the weekdays
 * and this month's days as blocks, in the Calendar's own grid, so the real one takes its place without a jump.
 */
export function CalendarSkeleton({ showNavigation = true, className = "" }: { showNavigation?: boolean; className?: string }) {
  const days = monthGrid(firstOfMonth(new Date())).length;
  return (
    <div aria-hidden className={`calendar ${className}`}>
      <div className="calendar__header">
        {showNavigation && <Skeleton className="h-8 w-8 shrink-0" />}
        <span className="calendar__title flex justify-center">
          <TextSkeleton className="w-32" />
        </span>
        {showNavigation && <Skeleton className="h-8 w-8 shrink-0" />}
      </div>
      <div className="calendar__weekdays">
        {Array.from({ length: 7 }, (_, i) => (
          <span key={i} className="calendar__weekday flex justify-center">
            <TextSkeleton className="w-6" />
          </span>
        ))}
      </div>
      <div className="calendar__grid">
        {Array.from({ length: days }, (_, i) => (
          <Skeleton key={i} className="rounded-[0.625rem]" />
        ))}
      </div>
    </div>
  );
}

export function Calendar({
  days = [],
  month,
  defaultMonth,
  onMonthChange,
  selected,
  onSelect,
  today = new Date(),
  legend,
  fill = 50,
  loading = false,
  showNavigation = true,
  locale = "en-GB",
  compact = false,
  isDisabled,
  className = "",
}: {
  days?: CalendarDay[];
  /** The month shown (any day of it), when the caller keeps it. */
  month?: Date;
  /** The month it opens on when it keeps its own; today's month if not given. */
  defaultMonth?: Date;
  /** Called with the first day of the month moved to (arrows, or a day of another month picked). */
  onMonthChange?: (first: Date) => void;
  /** The selected day, "YYYY-MM-DD". */
  selected?: string | null;
  /** Makes the days clickable; called with the day, the neighbouring months' included. */
  onSelect?: (date: string) => void;
  /** Which day is today (ringed). */
  today?: Date;
  legend?: CalendarLegendItem[];
  /** How strongly a day's colour fills its cell, in %. */
  fill?: number;
  /** Dimmed and not clickable while the month's days load; the cells stay where they are. */
  loading?: boolean;
  /** The arrows to the previous and next month. */
  showNavigation?: boolean;
  /** For the month's name, the weekdays and the tooltip's date. */
  locale?: string;
  /** Small square days with only their number: a month to pick a day from (DateInput), not to read. Its title opens
   *  the months of the year, and those the years, to get far quickly. */
  compact?: boolean;
  /** Days that cannot be picked ("YYYY-MM-DD" in, true = dimmed and not clickable). */
  isDisabled?: (date: string) => boolean;
  className?: string;
}) {
  const [own, setOwn] = useState(() => firstOfMonth(defaultMonth ?? today));
  const shown = firstOfMonth(month ?? own);
  const byDate = new Map(days.map((d) => [d.date, d]));
  const todayKey = calendarKey(today);
  const [hover, setHover] = useState<{ key: string; x: number; y: number } | null>(null);
  // What the compact one shows: the month's days, the year's months, or twelve years.
  const [view, setView] = useState<"days" | "months" | "years">("days");
  const year = shown.getFullYear();
  const dozen = Math.floor(year / 12) * 12;

  function go(first: Date) {
    if (month == null) setOwn(first);
    onMonthChange?.(first);
  }
  // The arrows move by what is on show: a month, a year, twelve years.
  const by = view === "days" ? { months: 1, label: "month" } : view === "months" ? { months: 12, label: "year" } : { months: 144, label: "years" };
  const step = (dir: -1 | 1) => go(new Date(year, shown.getMonth() + dir * by.months, 1));
  const title = view === "days" ? shown.toLocaleDateString(locale, { month: "long", year: "numeric" }) : view === "months" ? String(year) : `${dozen} – ${dozen + 11}`;

  // The tooltip follows the pointer, where the eye is; it is drawn on the body, so no card clips it.
  const track = (e: MouseEvent, key: string) => setHover({ key, x: e.clientX, y: e.clientY });

  const cells = monthGrid(shown).map((d) => {
    const key = calendarKey(d);
    const inMonth = d.getMonth() === shown.getMonth();
    return { d, key, inMonth, day: inMonth ? byDate.get(key) : undefined };
  });
  const tipCell = hover ? cells.find((c) => c.key === hover.key && c.day?.tooltip != null) : undefined;
  // Near the window's right or bottom edge it opens to the other side of the pointer.
  const flipX = hover ? hover.x > window.innerWidth - 320 : false;
  const flipY = hover ? hover.y > window.innerHeight - 220 : false;
  // 1 Jan 2024 was a Monday.
  const weekdays = Array.from({ length: 7 }, (_, i) => new Date(2024, 0, 1 + i).toLocaleDateString(locale, { weekday: "short" }).replace(".", ""));

  return (
    <div className={`calendar ${compact ? "is-compact" : ""} ${loading ? "is-loading" : ""} ${className}`}>
      <div className="calendar__header">
        {showNavigation && (
          <IconButton label={`Previous ${by.label}`} onClick={() => step(-1)}>
            <ChevronLeft size={16} />
          </IconButton>
        )}
        <span className="calendar__title">
          {compact ? (
            <button
              type="button"
              className="calendar__title-button"
              aria-label={view === "days" ? `${title}: choose a month` : view === "months" ? `${title}: choose a year` : title}
              disabled={view === "years"}
              onClick={() => setView(view === "days" ? "months" : "years")}
            >
              {title}
            </button>
          ) : (
            title
          )}
        </span>
        {showNavigation && (
          <IconButton label={`Next ${by.label}`} onClick={() => step(1)}>
            <ChevronRight size={16} />
          </IconButton>
        )}
      </div>

      {/* The months and the years are laid over the days, which keep their room: the box never changes size. */}
      <div className="calendar__body">
      <div className={`calendar__days ${view === "days" ? "" : "is-covered"}`} aria-hidden={view !== "days" || undefined}>
      <div className="calendar__weekdays">
        {weekdays.map((w) => (
          <div key={w} className="calendar__weekday">
            <span className="calendar__weekday-full">{w}</span>
            <span className="calendar__weekday-letter">{w.charAt(0)}</span>
          </div>
        ))}
      </div>

      <div className="calendar__grid" onMouseLeave={() => setHover(null)}>
        {cells.map(({ d, key, inMonth, day }) => {
          const background = day?.bands?.length ? bandsFill(day.bands, fill) : day?.color ? tint(day.color, fill) : null;
          const off = !!isDisabled?.(key);
          const props = {
            className: `calendar__cell ${inMonth ? "" : "is-other-month"} ${key === todayKey ? "is-today" : ""} ${key === selected ? "is-selected" : ""} ${off ? "is-disabled" : ""}`,
            "data-filled": background ? "" : undefined,
            style: background ? ({ "--calendar-fill": background } as CSSProperties) : undefined,
            "aria-label": d.toLocaleDateString(locale, { weekday: "long", day: "numeric", month: "long", year: "numeric" }),
            onMouseMove: (e: MouseEvent) => track(e, key),
          };
          const body = (
            <>
              <span className="calendar__day">{d.getDate()}</span>
              <span className="calendar__content">{day?.content}</span>
              <span className="calendar__badges">
                {day?.badges?.map((b, i) => (
                  <span key={i} title={b.label} aria-label={b.label} className="calendar__badge" style={{ "--calendar-badge": b.color } as CSSProperties} />
                ))}
              </span>
            </>
          );
          return onSelect ? (
            <button
              key={key}
              type="button"
              aria-pressed={key === selected}
              aria-current={key === todayKey ? "date" : undefined}
              disabled={off}
              onClick={() => {
                onSelect(key);
                if (!inMonth) go(firstOfMonth(d));
              }}
              {...props}
            >
              {body}
            </button>
          ) : (
            <div key={key} {...props}>
              {body}
            </div>
          );
        })}
      </div>
      </div>
      {view !== "days" && (
        <div className="calendar__picks">
          {view === "months"
            ? Array.from({ length: 12 }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  className={`calendar__pick ${i === shown.getMonth() ? "is-selected" : ""} ${year === today.getFullYear() && i === today.getMonth() ? "is-today" : ""}`}
                  onClick={() => {
                    go(new Date(year, i, 1));
                    setView("days");
                  }}
                >
                  {new Date(2024, i, 1).toLocaleDateString(locale, { month: "long" })}
                </button>
              ))
            : Array.from({ length: 12 }, (_, i) => dozen + i).map((y) => (
                <button
                  key={y}
                  type="button"
                  className={`calendar__pick ${y === year ? "is-selected" : ""} ${y === today.getFullYear() ? "is-today" : ""}`}
                  onClick={() => {
                    go(new Date(y, shown.getMonth(), 1));
                    setView("months");
                  }}
                >
                  {y}
                </button>
              ))}
        </div>
      )}
      </div>

      {hover &&
        tipCell &&
        createPortal(
          <div
            className="pointer-events-none fixed z-[80] flex w-max max-w-[320px] flex-col gap-2 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-3 text-[13px] text-[var(--foreground)] shadow-xl"
            style={{ left: hover.x, top: hover.y, transform: `translate(${flipX ? "calc(-100% - 14px)" : "14px"}, ${flipY ? "calc(-100% - 14px)" : "14px"})` }}
          >
            {tipCell.day?.tooltip}
          </div>,
          document.body,
        )}

      {!!legend?.length && (
        <ul className="calendar__legend">
          {legend.map((l) => (
            <li key={l.label} className="calendar__legend-item">
              <span
                className={l.kind === "dot" ? "calendar__legend-dot" : "calendar__legend-swatch"}
                style={l.kind === "dot" ? ({ "--calendar-badge": l.color } as CSSProperties) : { background: tint(l.color, fill) }}
              />
              <span className="calendar__legend-label">{l.label}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
