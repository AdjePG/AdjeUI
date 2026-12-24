"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useDismiss } from "../internal/layers";
import { useIsoLayoutEffect } from "../internal/useIsoLayoutEffect";
import { useMediaQuery } from "../internal/useMediaQuery";

// Panel anchored to a trigger: closes on outside click or Escape. Used for
// pickers, notification bells, user menus and the Select list.
//
//   <Popover placement="top" trigger={({ open, toggle }) => <button onClick={toggle}>…</button>}>
//     <Menu title="Account" items={[…]} />
//   </Popover>
//
// The panel is portalled into <body> with a fixed position computed from the
// trigger, so no overflow container clips it; it follows scrolls and resizes
// and opens upwards when it does not fit below. `placement="right"` opens it
// beside the trigger (on its left when there is no room), top edges aligned. On a phone it becomes a
// BOTTOM SHEET (full width, over a scrim): anchoring needs a pointer that can
// aim and room around the trigger, and a thumb has neither.
//
// With the keyboard, a panel of menu items is reached from the trigger with Tab or the arrows, which move through
// them; past either end with Tab, with Escape or after picking, the focus is back on the trigger.

// Exactly what (min-width: 640px) is not: no fractional width falls between the two.
const SHEET_QUERY = "not all and (min-width: 640px)";
const MENU_ITEM = '[role="menuitem"]:not(:disabled)';

export function Popover({
  trigger,
  children,
  placement = "bottom",
  align = "stretch",
  width,
  className = "",
  panelClassName = "",
  sheet = true,
  role = "dialog",
}: {
  trigger: (p: { open: boolean; toggle: () => void; close: () => void }) => ReactNode;
  children: ReactNode | ((p: { close: () => void }) => ReactNode);
  /** Preferred side; it flips when there is no room. "right": beside the trigger, top edges aligned. */
  placement?: "top" | "bottom" | "right";
  /** "stretch" = same width as the trigger. */
  align?: "start" | "end" | "stretch";
  /** Fixed panel width (px); overrides align="stretch". */
  width?: number;
  /** Classes on the anchor wrapper. */
  className?: string;
  /** Classes on the panel. Its max height is `--popover-max-h` (default: the window). */
  panelClassName?: string;
  /** false = stay anchored to the trigger on a phone too. */
  sheet?: boolean;
  /** ARIA role of the panel ("listbox" for a list of values). */
  role?: "dialog" | "listbox" | "menu";
}) {
  const [open, setOpen] = useState(false);
  // Read in JS, not CSS: on a sheet there is no position to compute.
  const narrow = useMediaQuery(SHEET_QUERY);
  const asSheet = sheet && narrow;
  const anchorRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ top: number; left: number; width?: number } | null>(null);

  const place = useCallback(() => {
    const anchor = anchorRef.current;
    const panel = panelRef.current;
    if (!anchor || !panel) return;
    const r = anchor.getBoundingClientRect();
    const height = panel.offsetHeight;
    const panelWidth = width ?? (align === "stretch" ? r.width : panel.offsetWidth);
    const margin = 6;
    const gap = 8;

    // Beside the trigger: on its right, or its left when that does not fit; its top level with the trigger's, kept
    // inside the window.
    if (placement === "right") {
      const w = width ?? panel.offsetWidth;
      const onRight = r.right + gap + w <= window.innerWidth - gap;
      const sideLeft = onRight ? r.right + gap : Math.max(gap, r.left - gap - w);
      const sideTop = Math.max(gap, Math.min(r.top, window.innerHeight - gap - height));
      setPos((p) => (p && p.top === sideTop && p.left === sideLeft && p.width === width ? p : { top: sideTop, left: sideLeft, width }));
      return;
    }

    // Vertical: the preferred side if it fits; else the other; else whichever has more room.
    const fitsBelow = r.bottom + margin + height <= window.innerHeight - gap;
    const fitsAbove = r.top - margin - height >= gap;
    let below = placement === "bottom" ? fitsBelow || !fitsAbove : !fitsAbove && fitsBelow;
    if (!fitsBelow && !fitsAbove) below = window.innerHeight - r.bottom >= r.top;
    let top = below ? r.bottom + margin : r.top - margin - height;
    top = Math.max(gap, Math.min(top, window.innerHeight - gap - height));

    // Horizontal: aligned to the trigger and kept inside the window.
    let left = align === "end" ? r.right - panelWidth : r.left;
    left = Math.max(gap, Math.min(left, window.innerWidth - gap - panelWidth));

    const next = { top, left, width: width ?? (align === "stretch" ? r.width : undefined) };
    setPos((p) => (p && p.top === next.top && p.left === next.left && p.width === next.width ? p : next));
  }, [align, placement, width]);

  useIsoLayoutEffect(() => {
    if (!open || asSheet) {
      setPos(null);
      return;
    }
    place();
  }, [open, asSheet, place]);

  const close = useCallback(() => {
    const focused = document.activeElement;
    // The panel sits at the end of the page: closed with the focus in it, the next Tab would start there.
    if (focused?.matches(MENU_ITEM) && panelRef.current?.contains(focused)) {
      anchorRef.current?.querySelector<HTMLElement>("button, a[href]")?.focus({ preventScroll: true });
    }
    setOpen(false);
  }, []);
  const toggle = useCallback(() => setOpen((o) => !o), []);

  useDismiss([anchorRef, panelRef], close, open);

  // Follow scrolls of any container (capture) and resizes, once per frame.
  useEffect(() => {
    if (!open || asSheet) return;
    let raf = 0;
    const schedule = () => {
      if (!raf)
        raf = requestAnimationFrame(() => {
          raf = 0;
          place();
        });
    };
    document.addEventListener("scroll", schedule, true);
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("scroll", schedule, true);
      window.removeEventListener("resize", schedule);
    };
  }, [open, asSheet, place]);

  function onKeyDown(e: KeyboardEvent) {
    const step = e.key === "ArrowDown" || (e.key === "Tab" && !e.shiftKey) ? 1 : e.key === "ArrowUp" || e.key === "Tab" ? -1 : 0;
    if (!open || !step || e.defaultPrevented) return;
    const items = Array.from(panelRef.current?.querySelectorAll<HTMLElement>(MENU_ITEM) ?? []);
    const at = items.indexOf(e.target as HTMLElement);
    // From the trigger only forwards with Tab; from anything else in the panel (a search box), Tab does as always.
    const outside = at < 0 && !anchorRef.current?.contains(e.target as Node);
    if (!items.length || (e.key === "Tab" && at < 0 && (step < 0 || outside))) return;
    e.preventDefault();
    const next = at < 0 ? (step > 0 ? 0 : items.length - 1) : at + step;
    if (e.key === "Tab" && !items[next]) close();
    else items[(next + items.length) % items.length].focus();
  }

  const body = typeof children === "function" ? children({ close }) : children;

  return (
    <div ref={anchorRef} className={`relative ${className}`} onKeyDown={onKeyDown}>
      {trigger({ open, toggle, close })}
      {open &&
        typeof document !== "undefined" &&
        createPortal(
          asSheet ? (
            <>
              {/* The scrim makes it a sheet: the rest is out of play, and it is a big target to dismiss. */}
              <div className="drawer-fade fixed inset-0 z-[79] bg-black/45" onClick={close} aria-hidden />
              <div
                ref={panelRef}
                role={role}
                aria-modal={role === "dialog" || undefined}
                // Its own scrollbar with no gutter: the platform's landed on
                // the rounded corner, and a sheet opens at its final size.
                // No grab bar: the sheet cannot be dragged.
                className={`sheet-in custom-scrollbar scroll-no-gutter fixed inset-x-0 bottom-0 z-[80] card max-h-[80vh] overscroll-contain !rounded-b-none !rounded-t-2xl pb-[env(safe-area-inset-bottom)] ${panelClassName}`}
              >
                {body}
              </div>
            </>
          ) : (
            <div
              ref={panelRef}
              role={role}
              className={`fixed z-[80] card custom-scrollbar scroll-no-gutter max-h-[var(--popover-max-h,calc(100dvh-16px))] overscroll-contain blue-shadow toast-in ${panelClassName}`}
              style={{
                top: pos?.top ?? 0,
                left: pos?.left ?? 0,
                width: pos?.width ?? width,
                // Invisible until measured: avoids the flicker in the corner.
                visibility: pos ? "visible" : "hidden",
              }}
            >
              {body}
            </div>
          ),
          document.body,
        )}
    </div>
  );
}
