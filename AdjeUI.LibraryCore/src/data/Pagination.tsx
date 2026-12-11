"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { Skeleton, TextSkeleton } from "../primitives/Skeleton";

// The line over it, shared with the skeleton.
const BAR = "text-[13px] text-muted mt-3 pt-2 border-t border-[var(--border)]";

// List pagination: total + previous/next.
export function Pagination({
  page,
  pageCount,
  total,
  onPage,
  noun = "results",
}: {
  /** 1-based. */
  page: number;
  pageCount: number;
  /** Number of results, shown at the left. */
  total: number;
  onPage: (p: number) => void;
  /** "results", "students"… */
  noun?: string;
}) {
  if (pageCount <= 1) {
    return <div className={BAR}>{total} {noun}</div>;
  }
  return (
    <div className={`flex items-center justify-between gap-2 ${BAR}`}>
      <span>{total} {noun}</span>
      <div className="flex items-center gap-1">
        <button
          type="button"
          className="p-1.5 rounded-lg hover:bg-[var(--hover)] disabled:opacity-30 disabled:cursor-not-allowed"
          onClick={() => onPage(page - 1)}
          disabled={page <= 1}
          aria-label="Previous"
        >
          <ChevronLeft size={16} />
        </button>
        <span className="px-1">
          Page <b className="text-[var(--foreground)]">{page}</b> of {pageCount}
        </span>
        <button
          type="button"
          className="p-1.5 rounded-lg hover:bg-[var(--hover)] disabled:opacity-30 disabled:cursor-not-allowed"
          onClick={() => onPage(page + 1)}
          disabled={page >= pageCount}
          aria-label="Next"
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}

/** A Pagination on its way: the count and (with `pages`, the default) the previous / page / next controls. */
export function PaginationSkeleton({ pages = true }: { pages?: boolean }) {
  return (
    <div className={`flex items-center justify-between gap-2 ${BAR}`}>
      <TextSkeleton className="w-20" />
      {/* The arrows are 28px: 16px icons in 6px of padding. */}
      {pages && <Skeleton className="h-7 w-36" />}
    </div>
  );
}
