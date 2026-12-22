"use client";

import type { ReactNode } from "react";
import { Skeleton, TextSkeleton } from "../primitives/Skeleton";
import { AvatarSkeleton, RingedAvatarSkeleton } from "../primitives/Avatar";
import { ControlSkeleton } from "../controls/Button";
import { PageHeaderSkeleton } from "./PageHeader";
import { SectionTitleSkeleton } from "./SectionTitle";

// Skeletons of the layouts every app repeats, which AdjeUI has no component for: a row of a list, a card of a grid
// headed by a banner, a whole page. Each is measured like the apps build them, so the real one takes its place
// without a jump; anything else is put together from the components' own skeletons.

type Lead = "circle" | "square" | "none";

/**
 * A row of a list on its way: its 14px title and a line of detail as tall as a line with pills (20px), 62px as a row
 * with two lines. Only the text: a 32px picture (`lead`) and an action at its end only when asked for.
 */
export function ListRowSkeleton({ lead = "none", detail = true, action = false }: { lead?: Lead; detail?: boolean; action?: boolean }) {
  return (
    <div className="flex items-center gap-3 px-3 py-2.5">
      {lead !== "none" && <AvatarSkeleton shape={lead} />}
      <div className="min-w-0 flex-1">
        <TextSkeleton className="w-2/5 text-sm" />
        {detail && (
          <div className="mt-0.5 flex min-h-5 items-center text-xs">
            <TextSkeleton className="w-3/5" />
          </div>
        )}
      </div>
      {/* An IconButton's 32px. */}
      {action && <Skeleton className="h-8 w-8 shrink-0" />}
    </div>
  );
}

/** A list on its way: `rows` ListRowSkeletons in a card, a line between each (as the apps' lists are drawn). */
export function ListSkeleton({ rows = 3, lead, detail, action }: { rows?: number; lead?: Lead; detail?: boolean; action?: boolean }) {
  return (
    <div className="card divide-y divide-[var(--border)] overflow-hidden">
      {Array.from({ length: rows }, (_, i) => (
        <ListRowSkeleton key={i} lead={lead} detail={detail} action={action} />
      ))}
    </div>
  );
}

/**
 * A card of a grid on its way: a banner (`banner` gives its proportion, 4:1 by default), a 48px face over its edge
 * (`face`), a 16px title, a 12px subtitle and a row of small buttons at the foot. As tall as the row it sits in.
 */
export function BannerCardSkeleton({
  banner = "aspect-[4/1]",
  face = "circle",
  subtitle = true,
  actions = true,
}: {
  banner?: string;
  face?: Lead;
  subtitle?: boolean;
  actions?: boolean;
}) {
  return (
    <div className="card flex h-full flex-col overflow-hidden">
      <Skeleton className={`w-full rounded-none ${banner}`} />
      <div className={`flex flex-1 flex-col gap-3 px-4 pb-4 ${face === "none" ? "pt-4" : ""}`}>
        {/* The card's colour rings the face, cut out of the banner. */}
        {face !== "none" && <RingedAvatarSkeleton size="lg" shape={face} ring="ring-4 ring-[var(--card)]" className="relative -mt-6" />}
        <div className="min-w-0">
          <TextSkeleton className="w-3/5 text-base leading-snug" />
          {subtitle && <TextSkeleton className="mt-1.5 w-2/5 text-xs" />}
        </div>
        {actions && (
          <div className="mt-auto flex items-center gap-2 pt-1">
            <ControlSkeleton size="sm" className="w-24" />
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * A page on its way, for one that would show nothing until its data arrives: a PageHeaderSkeleton (with `tabs` tabs)
 * and the page's column (centred, at most 72rem, padded like the header) holding `children`, by default a section of
 * rows. It says `label` to screen readers.
 */
export function PageSkeleton({ tabs = 0, label = "Loading", children }: { tabs?: number; label?: string; children?: ReactNode }) {
  return (
    <>
      <PageHeaderSkeleton tabs={tabs} />
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-5 sm:px-6">
        <span role="status" className="sr-only">
          {label}
        </span>
        {children ?? (
          <section>
            <SectionTitleSkeleton />
            <ListSkeleton rows={4} />
          </section>
        )}
      </div>
    </>
  );
}
