"use client";

import { ReactNode } from "react";
import { Skeleton } from "./Skeleton";

const SIZES = { md: "w-7 h-7 rounded-lg", lg: "w-8 h-8 rounded-xl" } as const;

// Square chip with the app's identity gradient, for icons in titles and
// headers. Decorative: a clickable icon is an IconButton.
export function IconChip({
  children,
  size = "md",
}: {
  children: ReactNode;
  /** md = 28px, lg = 32px. */
  size?: "md" | "lg";
}) {
  return <span className={`bg-app-gradient inline-flex items-center justify-center text-white shrink-0 ${SIZES[size]}`}>{children}</span>;
}

/** An IconChip on its way (a title whose icon depends on the data). */
export function IconChipSkeleton({ size = "md" }: { size?: "md" | "lg" }) {
  return <Skeleton className={`shrink-0 ${SIZES[size]}`} />;
}
