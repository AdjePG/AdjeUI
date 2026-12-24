"use client";

import { useRef, useState } from "react";
import type { LucideIcon } from "lucide-react";
import { useIsoLayoutEffect } from "../internal/useIsoLayoutEffect";
import { stepWindow } from "./stepWindow";

/** Between one piece and the next, in px. */
const GAP = 8;

export interface StepPart {
  label: string;
  icon: LucideIcon;
  /** How many steps it takes. */
  steps: number;
}

/**
 * How far along something made in steps is: a piece for each part, filled as its steps are done, the current one in bold.
 * The step on screen fills half of its share, so a part is only full once it is left behind.
 * When the pieces do not all fit at `min` px it shows fewer, with the current one in the middle, and slides as it moves on.
 */
export function StepBar({
  label,
  parts,
  at,
  min = 76,
  className = "",
}: {
  /** What it measures, for a screen reader. */
  label: string;
  parts: StepPart[];
  /** The step on screen, from 0. */
  at: number;
  /** The narrowest a piece gets, in px, before fewer are shown. */
  min?: number;
  className?: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  // Before paint, so it never shows more pieces than fit.
  useIsoLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const measure = () => setWidth(el.clientWidth);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const count = parts.length;
  const total = parts.reduce((sum, p) => sum + p.steps, 0);
  const starts = parts.map((_, i) => parts.slice(0, i).reduce((sum, p) => sum + p.steps, 0));
  const current = Math.max(starts.filter((s) => s <= at).length - 1, 0);
  const { first, shown } = stepWindow({ count, current, width, min, gap: GAP });
  // Where the fill ends, in pieces, and how much of the last one it has gone through.
  const share = (at + 0.5 - starts[current]) / parts[current].steps;
  const end = `calc((100% + ${GAP}px) * ${(current + share) / count} - ${share * GAP}px)`;
  return (
    <div ref={box} className={`overflow-hidden ${className}`} role="progressbar" aria-label={label} aria-valuemin={1} aria-valuemax={total} aria-valuenow={at + 1} aria-valuetext={parts[current].label}>
      {/* Keyed by how many fit, so it slides from step to step but not when the screen changes size. */}
      <div
        key={shown}
        className="flex flex-col gap-2 transition-transform duration-300 motion-reduce:transition-none"
        style={{ width: `calc((100% + ${GAP}px) * ${count / shown} - ${GAP}px)`, transform: `translateX(calc((100% + ${GAP}px) * ${-first / count}))` }}
      >
        <div className="relative h-1.5">
          <div className="absolute inset-0 flex" style={{ gap: GAP }}>
            {parts.map((p) => (
              <span key={p.label} className="flex-1 rounded-full bg-[var(--hover)]" />
            ))}
          </div>
          {/* One fill over all the pieces, so the next never starts before the one behind it is full; one gradient across them too. */}
          <div className="absolute inset-0 flex transition-[clip-path] duration-300 motion-reduce:transition-none" style={{ gap: GAP, clipPath: `inset(0 calc(100% - ${end}) 0 0 round 999px)` }}>
            {parts.map((p, i) => (
              <span
                key={p.label}
                className="flex-1 rounded-full bg-app-gradient"
                style={{
                  backgroundSize: `calc(${count * 100}% + ${(count - 1) * GAP}px) 100%`,
                  backgroundPosition: `${(i / Math.max(count - 1, 1)) * 100}% 0`,
                }}
              />
            ))}
          </div>
        </div>
        <div className="flex" style={{ gap: GAP }}>
          {parts.map(({ label: name, icon: Icon }, i) => (
            <span key={name} className={`flex min-w-0 flex-1 items-center gap-1.5 text-[13px] leading-5 transition-colors ${i === current ? "font-semibold" : i < current ? "font-medium" : "text-muted"}`}>
              <Icon size={15} className={`shrink-0 ${i <= current ? "text-accent" : ""}`} />
              <span className="truncate">{name}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
