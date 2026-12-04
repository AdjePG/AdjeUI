"use client";

import { ReactNode, useId, useRef } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { IconButton } from "../controls/IconButton";
import { useEscape } from "../internal/layers";

// Centered dialog; full screen on a phone. Drawn on the page's body (as Popover), so a dialog opened from
// inside a Drawer or any other layer always sits above it. `footer` is the ACTION ZONE: pass
// it the buttons (create/save/cancel) and they're drawn in their own bar, the
// same in every dialog. Don't put them in children. With a footer there is no X in the title bar: its Cancel (or Close)
// is the way out, besides Escape and a click outside; without one, the X is.
//
//   <Modal … footer={<><Button variant="ghost" onClick={onClose}>Cancel</Button>
//                     <Button onClick={save}>Save</Button></>}>
export function Modal({
  open,
  onClose,
  title,
  children,
  footer,
  wide = false,
  size,
  scrollBody = true,
  bare = false,
}: {
  open: boolean;
  /** Escape, a click on the backdrop and the X call it. */
  onClose: () => void;
  /** Text, or whatever is needed: a face and a name, a status chip… */
  title: ReactNode;
  children: ReactNode;
  /** The dialog's buttons (ghost Cancel + primary action). */
  footer?: ReactNode;
  /** @deprecated Use `size="lg"`. */
  wide?: boolean;
  /** Width: "md" (default), "lg" or "xl" (a page to read inside, such as a document preview). */
  size?: "md" | "lg" | "xl";
  /** The dialog fits in the window and only its content scrolls, with the title and footer staying put (the
   *  default; menus and pickers inside are drawn on the body, so nothing clips them). false: the dialog grows with
   *  its content and the backdrop scrolls instead. */
  scrollBody?: boolean;
  /** Fits in the window like scrollBody, but the body has no padding and
   *  does not scroll: the content lays itself out (a fixed search over a scrolling list). */
  bare?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const titleId = useId();
  useEscape(onClose, open, [ref]);
  if (!open || typeof document === "undefined") return null;
  const fit = scrollBody || bare;
  // A title and buttons only (a confirmation with nothing more to say): no empty band between them.
  const empty = children == null || children === false || children === "";
  const width = { md: "max-w-lg", lg: "max-w-3xl", xl: "max-w-6xl" }[size ?? (wide ? "lg" : "md")];
  return createPortal(
    <div
      ref={ref}
      // Always able to scroll: a window lower than the dialog's minimum
      // scrolls the backdrop instead of squeezing the dialog.
      className="custom-scrollbar scroll-no-gutter fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/50 p-4 max-sm:p-0"
      // A press on the backdrop's own scrollbar (right of its content box) is
      // not a click outside.
      onMouseDown={(e) => {
        const el = e.currentTarget;
        if (e.target === el && e.clientX < el.getBoundingClientRect().left + el.clientWidth) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      <div
        className={`card w-full ${width} blue-shadow flex flex-col max-sm:max-w-none max-sm:rounded-none max-sm:border-0 ${
          // Fitting: centred, as tall as the window allows but never under 18rem.
          fit ? "my-auto max-h-[max(18rem,calc(100dvh-2rem))] max-sm:h-[max(18rem,100dvh)] max-sm:max-h-none" : "my-8 max-sm:my-0 max-sm:min-h-dvh"
        }`}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className={`flex shrink-0 items-center justify-between p-5 pb-4 ${empty ? "" : "border-b border-[var(--border)]"}`}>
          <h3 id={titleId} className="text-lg font-semibold min-w-0">{title}</h3>
          {!footer && (
            <IconButton label="Close" onClick={onClose}>
              <X size={18} />
            </IconButton>
          )}
        </div>
        {empty ? null : bare ? (
          <div className="flex min-h-0 flex-1 flex-col">{children}</div>
        ) : scrollBody ? (
          // The bar's 14px gutter is always there, so the right padding is
          // what is left of the 20px: the content sits centred all the same.
          <div className="custom-scrollbar min-h-0 flex-1 pb-5 pl-5 pr-1.5 pt-4">{children}</div>
        ) : (
          <div className="px-5 pb-5 pt-4 max-sm:flex-1">{children}</div>
        )}
        {footer && (
          <div className="flex shrink-0 items-center justify-end gap-2 px-5 py-3.5 border-t border-[var(--border)]">
            {footer}
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}
