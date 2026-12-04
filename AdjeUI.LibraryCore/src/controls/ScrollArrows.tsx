"use client";

import { ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useScrollEdges } from "./useScrollEdges";

// Row that does not fit: instead of a scrollbar (different on every OS and
// invisible on Mac until touched) an arrow appears at each end that has more
// content, and both go once everything fits. Tabs and Segmented use it.
//
//   <ScrollArrows><div className="flex gap-2">...</div></ScrollArrows>
//
// The row itself fades out at an end that has more (a mask, not a colour laid over it), so it reads the same on any
// background, a translucent bar included.
export function ScrollArrows({
  children,
  className = "",
  step = 140,
}: {
  children: ReactNode;
  className?: string;
  /** Pixels advanced per press. */
  step?: number;
}) {
  const { ref, measure, start: left, end: right } = useScrollEdges<HTMLDivElement>();

  function move(dir: -1 | 1) {
    ref.current?.scrollBy({ left: dir * step, behavior: "smooth" });
  }

  return (
    <div className={`relative min-w-0 ${className}`}>
      <div
        ref={ref}
        onScroll={measure}
        className="no-scrollbar overflow-x-auto overscroll-x-contain"
        style={left || right ? { maskImage: fade(left, right), WebkitMaskImage: fade(left, right) } : undefined}
      >
        {children}
      </div>

      {left && <Arrow side="left" onClick={() => move(-1)} />}
      {right && <Arrow side="right" onClick={() => move(1)} />}
    </div>
  );
}

// The row fades out over the last 2.5rem of each end that has more.
function fade(left: boolean, right: boolean): string {
  return `linear-gradient(to right, ${left ? "transparent 0, #000 2.5rem" : "#000 0"}, ${right ? "#000 calc(100% - 2.5rem), transparent 100%" : "#000 100%"})`;
}

// A bare chevron where the row fades: the fade already says "more this way", a round button would read as a control
// of its own.
function Arrow({ side, onClick }: { side: "left" | "right"; onClick: () => void }) {
  const isLeft = side === "left";
  return (
    <div className={`pointer-events-none absolute inset-y-0 z-10 flex items-stretch ${isLeft ? "left-0" : "right-0"}`}>
      <button
        type="button"
        tabIndex={-1}
        aria-label={isLeft ? "Scroll left" : "Scroll right"}
        onClick={onClick}
        className="pointer-events-auto inline-flex w-6 items-center justify-center text-muted transition hover:text-[var(--foreground)]"
      >
        {isLeft ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
      </button>
    </div>
  );
}
