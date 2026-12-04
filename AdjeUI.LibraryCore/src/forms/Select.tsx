"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Check, ChevronDown, Search } from "lucide-react";
import { useFieldErrorId, useFieldInvalid, useFieldLabelId } from "./Field";
import { INPUT_SIZES } from "./Input";
import type { ControlSize } from "../controls/Button";
import { Popover } from "../overlays/Popover";

// Custom select (same look in every app and OS). The trigger measures
// --control-h-* like Input and Button; the list opens in a Popover, so no
// overflow parent clips it. Inside a <Field error="…"> it turns red on its own.
// Every option is one template, [icon] label [check]: as soon as one option
// has an icon, every row keeps the slot so the labels line up. `searchable`
// puts a search box over a long list (accents and case do not matter).
export type SelectOption<T extends string = string> = { value: T; label: string; icon?: ReactNode };

// The search over a searchable list. The panel is hidden until it is placed, and a hidden field takes no focus:
// it is focused two frames after it opens, once it shows.
function SearchBox({ value, onChange, onEnter }: { value: string; onChange: (v: string) => void; onEnter: () => void }) {
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    let inner = 0;
    const outer = requestAnimationFrame(() => {
      inner = requestAnimationFrame(() => ref.current?.focus());
    });
    return () => {
      cancelAnimationFrame(outer);
      cancelAnimationFrame(inner);
    };
  }, []);
  return (
    // Stays at the top while the options scroll under it.
    <div className="sticky top-0 z-10 -mx-1 -mt-1 border-b border-[var(--border)] bg-[var(--card)] p-1.5">
      <label className="flex items-center gap-2 rounded-lg bg-[var(--field-bg,var(--background))] px-2.5">
        <Search size={14} className="shrink-0 text-muted" />
        <input
          ref={ref}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && onEnter()}
          placeholder="Search"
          aria-label="Search the options"
          className="h-8 min-w-0 flex-1 bg-transparent text-sm outline-none"
        />
      </label>
    </div>
  );
}

// "Árbol" matches "arbol": lower case, without accents.
const fold = (text: string) => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/** The icon slot: one fixed box, so every row starts its label at the same x. */
function OptionIcon({ icon, on }: { icon?: ReactNode; on: boolean }) {
  return (
    <span
      aria-hidden
      className={`inline-flex h-4 w-4 shrink-0 items-center justify-center [&>svg]:max-h-4 [&>svg]:max-w-4 ${
        on ? "text-[var(--accent-blue)]" : "text-muted"
      }`}
    >
      {icon}
    </span>
  );
}

export function Select<T extends string = string>({
  value,
  onChange,
  options,
  className = "",
  placeholder,
  invalid,
  size = "md",
  searchable = false,
}: {
  value: T;
  onChange: (v: T) => void;
  options: SelectOption<T>[];
  /** Classes on the wrapper (usually its width). */
  className?: string;
  /** Shown muted when no option matches `value` (otherwise "—"). */
  placeholder?: string;
  /** Red border; inside a Field with `error` it is set automatically. */
  invalid?: boolean;
  size?: ControlSize;
  /** A search box over the options, for a long list (tags, people…). */
  searchable?: boolean;
}) {
  const fieldInvalid = useFieldInvalid();
  const [query, setQuery] = useState("");
  const shown = searchable && query.trim() ? options.filter((o) => fold(o.label).includes(fold(query.trim()))) : options;
  const labelId = useFieldLabelId();
  const errorId = useFieldErrorId();
  const bad = invalid ?? fieldInvalid;
  const triggerId = useId();

  const current = options.find((o) => o.value === value);
  const withIcons = options.some((o) => o.icon != null);

  return (
    <Popover
      sheet={false}
      align="stretch"
      role="listbox"
      className={className}
      // 18rem tall: eight options with their gaps fit before a scrollbar appears.
      panelClassName="min-w-[170px] [--popover-max-h:18rem]"
      trigger={({ open, toggle }) => (
        <button
          type="button"
          aria-haspopup="listbox"
          aria-expanded={open}
          id={triggerId}
          // The Field's label, then the chosen value.
          aria-labelledby={labelId ? `${labelId} ${triggerId}` : undefined}
          aria-describedby={errorId}
          aria-invalid={bad || undefined}
          onClick={() => {
            setQuery("");
            toggle();
          }}
          className={`flex w-full items-center justify-between gap-2 border bg-[var(--field-bg,var(--background))] transition ${INPUT_SIZES[size]} ${
            bad
              ? "border-[var(--negative)]"
              : open
                ? "border-[var(--accent-blue)]"
                : "border-[var(--border)] hover:border-[var(--accent-blue)]"
          }`}
        >
          <span className="flex min-w-0 items-center gap-2">
            {withIcons && current && <OptionIcon icon={current.icon} on />}
            <span className={`truncate ${!current && placeholder ? "text-muted" : ""}`}>{current?.label ?? placeholder ?? "—"}</span>
          </span>
          <ChevronDown size={14} className={`text-muted shrink-0 transition-transform duration-150 ${open ? "rotate-180" : ""}`} />
        </button>
      )}
    >
      {({ close }) => (
        // 4px between options, as in Menu.
        <div className="flex flex-col gap-1 p-1">
          {searchable && (
            <SearchBox
              value={query}
              onChange={setQuery}
              // Enter picks the only option left.
              onEnter={() => {
                if (shown.length !== 1) return;
                onChange(shown[0].value);
                close();
              }}
            />
          )}
          {searchable && !shown.length && <p className="px-2.5 py-1.5 text-sm text-muted">No match</p>}
          {shown.map((o) => {
            const on = o.value === value;
            return (
              <button
                key={o.value}
                type="button"
                role="option"
                aria-selected={on}
                onClick={() => {
                  onChange(o.value);
                  close();
                }}
                className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-sm hover:bg-[var(--hover)] transition ${
                  on ? "font-semibold" : ""
                }`}
              >
                {withIcons && <OptionIcon icon={o.icon} on={on} />}
                <span className="min-w-0 flex-1 truncate">{o.label}</span>
                {on && <Check size={14} className="text-[var(--foreground)] shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </Popover>
  );
}
