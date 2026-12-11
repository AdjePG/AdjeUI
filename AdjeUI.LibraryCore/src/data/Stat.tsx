"use client";

import { ReactNode } from "react";
import { Card } from "../primitives/Card";
import { HelpTip } from "../overlays/HelpTip";
import { TONE_COLOR } from "../tokens/tone";
import { TextSkeleton } from "../primitives/Skeleton";

// The card, its label, value and hint lines: shared with the skeleton.
const CARD = "flex flex-col gap-1";
const LABEL = "text-[13px] text-muted flex items-center gap-1.5";
const VALUE = "text-2xl font-bold tracking-tight";
const HINT = "text-[12px] text-muted";

// Indicator card (KPI): label + large value + optional hint.
export function Stat({
  label,
  value,
  hint,
  tone = "neutral",
  help,
  icon,
}: {
  label: string;
  value: ReactNode;
  /** Small line under the value. */
  hint?: ReactNode;
  /** Colour of the value; "accent" = gradient text. */
  tone?: "neutral" | "positive" | "negative" | "accent";
  /** HelpTip next to the label. */
  help?: ReactNode;
  icon?: ReactNode;
}) {
  return (
    <Card className={CARD}>
      <div className={LABEL}>
        {icon && <span className="inline-flex">{icon}</span>}
        {label}
        {help && <HelpTip>{help}</HelpTip>}
      </div>
      <div
        className={`${VALUE} ${tone === "accent" ? "app-gradient-text" : ""}`}
        style={tone === "positive" || tone === "negative" ? { color: TONE_COLOR[tone] } : undefined}
      >
        {value}
      </div>
      {hint && <div className={HINT}>{hint}</div>}
    </Card>
  );
}

/** A Stat on its way: its label, value and (with `hint`) hint lines, at their sizes. */
export function StatSkeleton({ hint = false }: { hint?: boolean }) {
  return (
    <Card className={CARD}>
      <div className={LABEL}>
        <TextSkeleton className="w-24" />
      </div>
      <TextSkeleton className={`${VALUE} w-16`} />
      {hint && <TextSkeleton className={`${HINT} w-28`} />}
    </Card>
  );
}
