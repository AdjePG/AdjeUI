"use client";

import { ReactNode } from "react";
import { TextSkeleton } from "./Skeleton";
import { SectionTitleSkeleton } from "../layout/SectionTitle";

// Base surface: --card background, border and 16px radius (.card class from theme.css).
export function Card({
  children,
  className = "",
  glow = false,
}: {
  children: ReactNode;
  className?: string;
  /** Adds the app's identity shadow (--blue-shadow). */
  glow?: boolean;
}) {
  return (
    <div className={`card p-4 sm:p-5 ${glow ? "blue-shadow" : ""} ${className}`}>{children}</div>
  );
}

/** A Card of text on its way: a SectionTitle (with its icon) over `lines` lines of 14px text. */
export function CardSkeleton({ title = true, lines = 3, className = "" }: { title?: boolean; lines?: number; className?: string }) {
  return (
    <Card className={className}>
      {title && <SectionTitleSkeleton />}
      <TextSkeleton lines={lines} className="text-sm" />
    </Card>
  );
}
