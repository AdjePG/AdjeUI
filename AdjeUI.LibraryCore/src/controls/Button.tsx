"use client";

import { ReactNode } from "react";
import type { LinkLike } from "../internal/link";
import { Spinner } from "../primitives/Spinner";
import { Skeleton } from "../primitives/Skeleton";

// Standard button. The HEIGHT is fixed per size (--control-h-* tokens from
// theme.css) so no button is ever taller than another one or than an input.
// With `href` it renders a link that looks the same (never a button inside a link).
export type ButtonVariant = "primary" | "ghost" | "outline" | "danger";
export type ControlSize = "sm" | "md" | "lg";

/** Height and corner of a control of each size: Button, Input and Select (and so DateInput, TimeInput) share them. */
export const CONTROL_BOX: Record<ControlSize, string> = {
  sm: "h-[var(--control-h-sm)] rounded-lg",
  md: "h-[var(--control-h)] rounded-xl",
  lg: "h-[var(--control-h-lg)] rounded-xl",
};

const SIZES: Record<ControlSize, string> = {
  sm: `${CONTROL_BOX.sm} px-3 text-[13px]`,
  md: `${CONTROL_BOX.md} px-4 text-sm`,
  lg: `${CONTROL_BOX.lg} px-5 text-[15px]`,
};

const VARIANTS: Record<ButtonVariant, string> = {
  primary: "bg-app-gradient text-white blue-shadow hover:opacity-90",
  ghost: "hover:bg-[var(--hover)]",
  outline: "border border-[var(--border)] bg-[var(--card)] hover:bg-[var(--hover)]",
  danger: "text-[var(--negative)] border border-[var(--negative)] hover:bg-[color-mix(in_srgb,var(--negative)_10%,transparent)]",
};

// leading-none: the word's line is its own size, like the icon beside it, so
// both centre on the same pixel at any zoom; the height comes from --control-h.
const BASE =
  "inline-flex items-center justify-center gap-2 font-semibold leading-none whitespace-nowrap transition disabled:opacity-40 disabled:cursor-not-allowed aria-disabled:opacity-40 aria-disabled:pointer-events-none shrink-0";

export function Button({
  children,
  onClick,
  type = "button",
  variant = "primary",
  size = "md",
  className = "",
  disabled,
  title,
  full = false,
  loading = false,
  href,
  target,
  LinkComponent,
}: {
  children: ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: ButtonVariant;
  size?: ControlSize;
  className?: string;
  disabled?: boolean;
  title?: string;
  /** Takes the full width (w-full). */
  full?: boolean;
  /** Spinner + disabled, while an action runs. */
  loading?: boolean;
  /** Renders a link styled as this button. */
  href?: string;
  /** Link target; "_blank" also sets rel="noopener noreferrer". */
  target?: string;
  /** The link component for `href` (next/link). Default: "a". */
  LinkComponent?: LinkLike;
}) {
  const cls = `${BASE} ${SIZES[size]} ${VARIANTS[variant]} ${full ? "w-full" : ""} ${className}`;
  const content = (
    <>
      {loading && <Spinner label={null} />}
      {children}
    </>
  );
  if (href != null) {
    const A: LinkLike = LinkComponent ?? "a";
    const off = disabled || loading;
    return (
      <A
        href={href}
        target={target}
        rel={target === "_blank" ? "noopener noreferrer" : undefined}
        onClick={onClick}
        title={title}
        aria-disabled={off || undefined}
        tabIndex={off ? -1 : undefined}
        className={cls}
      >
        {content}
      </A>
    );
  }
  return (
    <button type={type} onClick={onClick} disabled={disabled || loading} title={title} className={cls}>
      {content}
    </button>
  );
}

/**
 * A control on its way (a Button, Input, Select, DateInput, TimeInput or Segmented whose value or label is data):
 * the height and corner of a control of that size. className gives its width (default: all its parent gives).
 */
export function ControlSkeleton({ size = "md", className = "w-full" }: { size?: ControlSize; className?: string }) {
  return <Skeleton className={`shrink-0 ${CONTROL_BOX[size]} ${className}`} />;
}
