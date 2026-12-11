"use client";

import { ReactNode, useRef } from "react";
import { X } from "lucide-react";
import { IconChip } from "../primitives/IconChip";
import { IconButton } from "../controls/IconButton";
import { useEscape } from "../internal/layers";

// Side panel (editors, AI panels). `footer` is the ACTION ZONE: a bar fixed
// at the bottom, always visible even when the content scrolls. Pass it the
// buttons (save/cancel); don't put them in children.
//
// It opens at once. What inside is still on its way shows as its skeleton
// (FieldSkeleton, ListSkeleton…) in the place it will take, so the panel never
// waits on the data and nothing in it jumps when the data arrives.
export function Drawer({
  open,
  onClose,
  title,
  icon,
  children,
  footer,
  wide = false,
}: {
  open: boolean;
  /** Escape, a click on the backdrop and the X call it. */
  onClose: () => void;
  title: string;
  /** Shown in an IconChip before the title. */
  icon?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  /** 640px instead of 440px (full width on a phone either way). */
  wide?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEscape(onClose, open, [ref]);
  if (!open) return null;
  return (
    <div ref={ref} className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true">
      <div className="drawer-fade absolute inset-0 bg-black/50" onClick={onClose} />
      <div
        className={`surface drawer-in relative h-full w-full ${wide ? "sm:w-[640px]" : "sm:w-[440px]"} max-w-full bg-[var(--secondary)] border-l border-[var(--border)] shadow-2xl flex flex-col`}
      >
        <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-[var(--border)] shrink-0">
          <h3 className="font-semibold flex items-center gap-2">
            {icon && <IconChip>{icon}</IconChip>}
            {title}
          </h3>
          <IconButton label="Close" onClick={onClose}>
            <X size={18} />
          </IconButton>
        </div>
        <div className="flex-1 overflow-y-auto custom-scrollbar p-4">{children}</div>
        {footer && (
          <div className="flex items-center justify-end gap-2 px-4 py-3 border-t border-[var(--border)] bg-[var(--secondary)] shrink-0">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
