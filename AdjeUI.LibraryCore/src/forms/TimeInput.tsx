"use client";

import type { ControlSize } from "../controls/Button";
import { Select } from "./Select";

// An hour of the day picked from two lists, hours and minutes (Selects, so it looks and measures like the rest of the
// controls, never the browser's own clock). Its value is a native time input's: "23:59"; "" is none.
//
//   <TimeInput value={time} onChange={setTime} />

const pad = (n: number) => String(n).padStart(2, "0");
const HOURS = Array.from({ length: 24 }, (_, h) => ({ value: pad(h), label: pad(h) }));

export function TimeInput({
  value,
  onChange,
  minuteStep = 5,
  size = "md",
  invalid,
  className = "",
}: {
  /** "HH:mm", or "" for none. */
  value: string;
  onChange: (value: string) => void;
  /** The minutes offered: every 5 by default (the one set is always offered too, as 23:59). */
  minuteStep?: number;
  size?: ControlSize;
  invalid?: boolean;
  className?: string;
}) {
  const [hour = "", minute = ""] = value ? value.split(":") : [];
  const step = Math.max(1, Math.min(30, Math.round(minuteStep)));
  const minutes = Array.from({ length: Math.ceil(60 / step) }, (_, i) => pad(i * step));
  if (minute && !minutes.includes(minute)) minutes.push(minute), minutes.sort();
  const set = (h: string, m: string) => onChange(`${h || "00"}:${m || "00"}`);
  return (
    <div className={`flex items-center gap-1.5 ${className}`}>
      <Select size={size} invalid={invalid} className="w-[4.5rem]" value={hour} placeholder="hh" options={HOURS} onChange={(h) => set(h, minute)} />
      <span className="text-muted">:</span>
      <Select
        size={size}
        invalid={invalid}
        className="w-[4.5rem]"
        value={minute}
        placeholder="mm"
        options={minutes.map((m) => ({ value: m, label: m }))}
        onChange={(m) => set(hour, m)}
      />
    </div>
  );
}
