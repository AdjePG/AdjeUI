"use client";

import { ReactNode } from "react";
import { IconChip, IconChipSkeleton } from "../primitives/IconChip";
import { TextSkeleton } from "../primitives/Skeleton";
import { HelpTip } from "../overlays/HelpTip";

// The row, the title and the subtitle, shared with the skeleton. The row is centred with its actions, from the top only
// when a subtitle makes it two lines; as tall as a small button with or without one, so sections side by side line up.
const rowCls = (subtitle: boolean) => `flex min-h-[var(--control-h-sm)] ${subtitle ? "items-start" : "items-center"} justify-between gap-3 mb-3`;
const TITLE = "text-[17px] font-semibold flex items-center gap-2.5";
const SUBTITLE = "text-[13px] text-muted mt-0.5";

// Section title inside a Card: chip + title (+ a tag after it, such as a count Pill) + subtitle + actions.
export function SectionTitle({
  icon,
  title,
  subtitle,
  tag,
  help,
  right,
}: {
  icon?: ReactNode;
  title: string;
  subtitle?: string;
  /** Beside the title: a count Pill ("Students 14"), a status. */
  tag?: ReactNode;
  help?: ReactNode;
  right?: ReactNode;
}) {
  return (
    <div className={rowCls(!!subtitle)}>
      <div>
        <h2 className={TITLE}>
          {icon && <IconChip>{icon}</IconChip>}
          {title}
          {tag}
          {help && <HelpTip>{help}</HelpTip>}
        </h2>
        {subtitle && <p className={SUBTITLE}>{subtitle}</p>}
      </div>
      {right}
    </div>
  );
}

/** A SectionTitle on its way: its icon chip (`icon`), title and (with `subtitle`) subtitle; `right` holds its real actions, if any. */
export function SectionTitleSkeleton({ icon = true, subtitle = false, right }: { icon?: boolean; subtitle?: boolean; right?: ReactNode }) {
  return (
    <div className={rowCls(subtitle)}>
      <div className="min-w-0">
        <div className={TITLE}>
          {icon && <IconChipSkeleton />}
          <TextSkeleton className="w-40" />
        </div>
        {subtitle && <TextSkeleton className={`${SUBTITLE} w-56`} />}
      </div>
      {right}
    </div>
  );
}
