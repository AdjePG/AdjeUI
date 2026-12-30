"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { PlainButton } from "../controls/PlainButton";
import { ScrollArrows } from "../controls/ScrollArrows";

export type SectionNavItem<T extends string> = {
  value: T;
  label: string;
  icon?: ReactNode;
  /** Red: the section that deletes or leaves something. */
  danger?: boolean;
  /** A line before it, setting it apart from those above (the danger one). */
  apart?: boolean;
};

// The sections of a settings page, as a list beside them: a column on a wide screen; on a phone a row that scrolls
// sideways, with an arrow at each end that has more (ScrollArrows) and the open one always brought into view. One is
// open at a time. On a phone the page usually keeps it stuck under its header (SettingsLayout does). `column` picks
// the shape whatever the screen (a page that measures its own room); left out, the screen's width decides.
//
//   <SectionNav value={section} onChange={setSection} items={[{ value: "profile", label: "Profile", icon: <User size={16} /> }, …]} />
// How much of each end ScrollArrows fades (2.5rem): the open one is brought clear of it.
const FADE = 40;

// The danger one set apart by a line, in a column.
const APART = "mt-2 border-t border-[var(--border)] pt-2";
const APART_MD = "md:mt-2 md:border-t md:border-[var(--border)] md:pt-2";

export function SectionNav<T extends string>({
  value,
  onChange,
  items,
  label = "Sections",
  className = "",
  style,
  column,
}: {
  value: T;
  onChange: (v: T) => void;
  items: SectionNavItem<T>[];
  /** Its accessible name. */
  label?: string;
  className?: string;
  style?: CSSProperties;
  /** A column (true) or a row (false) whatever the screen; left out, a column from md up. */
  column?: boolean;
}) {
  const listRef = useRef<HTMLUListElement>(null);
  // The open one in sight on the row (only sideways: the page itself does not move), also when the list turns into a row.
  useEffect(() => {
    const list = listRef.current;
    const row = list?.parentElement;
    const item = list?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!row || !item || row.scrollWidth <= row.clientWidth) return;
    const left = item.getBoundingClientRect().left - row.getBoundingClientRect().left + row.scrollLeft;
    if (left < row.scrollLeft + FADE || left + item.offsetWidth > row.scrollLeft + row.clientWidth - FADE) {
      row.scrollTo({ left: left - (row.clientWidth - item.offsetWidth) / 2, behavior: "smooth" });
    }
  }, [value, column]);

  return (
    // data-pinned: stuck under a page header (a phone's row), the overlay scrollbar starts below it too.
    <nav aria-label={label} className={className} style={style} data-pinned="">
      <ScrollArrows>
        <ul ref={listRef} className={`flex ${column === undefined ? "gap-1 md:flex-col md:gap-0.5" : column ? "flex-col gap-0.5" : "gap-1"}`}>
          {items.map((it) => {
            const active = it.value === value;
            return (
              <li key={it.value} className={`shrink-0 ${it.apart && column !== false ? (column ? APART : APART_MD) : ""}`}>
                <PlainButton
                  onClick={() => onChange(it.value)}
                  aria-current={active ? "page" : undefined}
                  className={`flex w-full items-center gap-2.5 whitespace-nowrap rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                    active ? "bg-[var(--hover)] font-semibold" : "hover:bg-[var(--hover)]"
                  } ${it.danger ? "text-[var(--negative)]" : active ? "text-[var(--foreground)]" : "text-muted hover:text-[var(--foreground)]"}`}
                >
                  {it.icon && <span className="flex shrink-0 [&>svg]:h-4 [&>svg]:w-4">{it.icon}</span>}
                  {it.label}
                </PlainButton>
              </li>
            );
          })}
        </ul>
      </ScrollArrows>
    </nav>
  );
}
