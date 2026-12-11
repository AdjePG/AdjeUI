"use client";

import { ReactNode } from "react";
import { Menu } from "lucide-react";
import { IconChip, IconChipSkeleton } from "../primitives/IconChip";
import { TextSkeleton } from "../primitives/Skeleton";
import { Tabs, TabsSkeleton } from "../controls/Tabs";
import type { SegmentedOption } from "../controls/Segmented";
import { sideNavState, useSideNavSelector } from "./sideNavState";

// The type of the title, shared with the skeleton.
const TITLE = "text-xl sm:text-2xl font-bold flex items-center gap-2.5 min-w-0 [flex:0_10_auto]";
// The tabs row: flush with the bottom edge, so the active tab's underline sits on the border line.
const TABS = "-ml-3 mt-1";

// The SINGLE page header, shared by every page:
//   row 1:  [☰ mobile only, if there's a SideNav] [chip + title] ..... [actions]
//   row 2:  [ sub-tabs ]  <- only if there are any
export function PageHeader<T extends string = string>({
  icon,
  title,
  actions,
  tabs,
  menu = true,
}: {
  icon: ReactNode;
  title: ReactNode;
  /** Normally a Toolbar. */
  actions?: ReactNode;
  tabs?: {
    value: T;
    onChange: (v: T) => void;
    options: (SegmentedOption<T> & { label: string })[];
  };
  /** false = no ☰ on mobile even with a SideNav mounted: for a screen laid
   *  over the app (a full-screen preview), where there is no menu to open. */
  menu?: boolean;
}) {
  return (
    <HeaderFrame menu={menu} actions={actions} tabs={tabs && <Tabs value={tabs.value} onChange={tabs.onChange} options={tabs.options} className={TABS} />}>
      {/* A long title is cut with "…" (whole on hover) and gives way before the actions do. */}
      <h1 className={TITLE}>
        <IconChip size="lg">{icon}</IconChip>
        <span className="min-w-0 truncate" title={typeof title === "string" ? title : undefined}>
          {title}
        </span>
      </h1>
    </HeaderFrame>
  );
}

/**
 * A PageHeader on its way, for a page that knows nothing yet: its chip, its title and (with `tabs`) that many tabs.
 * The ☰ works meanwhile. When the icon is known, the real PageHeader with `title={<TextSkeleton className="w-48" />}`
 * keeps it.
 */
export function PageHeaderSkeleton({ tabs = 0, actions, menu = true }: { tabs?: number; actions?: ReactNode; menu?: boolean }) {
  return (
    <HeaderFrame menu={menu} actions={actions} tabs={tabs > 0 && <TabsSkeleton count={tabs} className={TABS} />}>
      <div className={TITLE}>
        <IconChipSkeleton size="lg" />
        <TextSkeleton className="w-40 sm:w-56" />
      </div>
    </HeaderFrame>
  );
}

// The sticky bar, its ☰ and its rows, around the title of either.
function HeaderFrame({ menu, actions, tabs, children }: { menu: boolean; actions?: ReactNode; tabs?: ReactNode; children: ReactNode }) {
  const hasNav = useSideNavSelector((s) => s.mounted > 0);
  return (
    // The padding goes inside the max-width box, the way every page lays its
    // content out, so the title shares the content's left edge; the border
    // and background stay on the full-width <header>.
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[color-mix(in_srgb,var(--background)_80%,transparent)] backdrop-blur-md">
      <div className="max-w-6xl mx-auto w-full px-4 sm:px-6">
        <div className={`flex items-center gap-3 pt-3 ${tabs ? "pb-0" : "pb-3"}`}>
          {menu && hasNav && (
            <button
              type="button"
              onClick={() => sideNavState.open()}
              aria-label="Open menu"
              className="md:hidden inline-flex items-center justify-center w-9 h-9 -ml-1 rounded-lg hover:bg-[var(--hover)] shrink-0"
            >
              <Menu size={20} />
            </button>
          )}
          {children}
          {actions && <div className="min-w-0 flex justify-end [flex:1_1_auto]">{actions}</div>}
        </div>
        {tabs}
      </div>
    </header>
  );
}
