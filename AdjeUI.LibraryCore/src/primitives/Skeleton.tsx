"use client";

import type { CSSProperties } from "react";

// Loading placeholders. Every component that shows data has its own `<Name>Skeleton` beside it, built from these
// two and measured like it, so nothing moves when the data arrives: `{data ? <Stat … /> : <StatSkeleton />}`.

/**
 * Placeholder block that fades softly in and out; className gives the shape ("h-4 w-32", "w-9 h-9 rounded-full"), `style` a measure that
 * comes from a number. Its own corner (8px) unless the shape gives one.
 */
export function Skeleton({ className = "", style }: { className?: string; style?: CSSProperties }) {
  return <span aria-hidden className={`skeleton block ${className.includes("rounded") ? "" : "rounded-lg"} ${className}`} style={style} />;
}

/**
 * Lines of text on their way: each as tall as a line of the text it stands for (the font size and line height come
 * from className or from the parent), with the bar where the letters would sit. className also gives the width:
 * in a row it needs one ("text-2xl w-24"); left out, it takes its parent's. The last of several lines is shorter.
 */
export function TextSkeleton({ lines = 1, className = "" }: { lines?: number; className?: string }) {
  return (
    <span aria-hidden className={`block max-w-full ${className}`}>
      {Array.from({ length: lines }, (_, i) => (
        // On the baseline and cap-high: where the words of that size would be.
        <span key={i} className="block">
          <span className={`skeleton inline-block h-[0.7em] rounded ${lines > 1 && i === lines - 1 ? "w-3/5" : "w-full"}`} />
        </span>
      ))}
    </span>
  );
}
