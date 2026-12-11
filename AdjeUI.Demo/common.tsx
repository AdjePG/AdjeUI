import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { Card, Switch } from "../AdjeUI.LibraryCore/src";

// Pieces shared by every section of the demo.

export function Section({ id, title, subtitle, children }: { id: string; title: string; subtitle: string; children: ReactNode }) {
  return (
    <section id={id} className="flex scroll-mt-20 flex-col gap-4">
      <div>
        <h2 className="text-xl font-bold">{title}</h2>
        <p className="text-[13px] text-muted">{subtitle}</p>
      </div>
      {children}
    </section>
  );
}

// Whether every block shows its skeleton: the switch in the page header turns them all; each block also has its own.
export const SkeletonsContext = createContext(false);

// Whether the block a Row is in shows its skeletons.
const LoadingContext = createContext(false);

// One component, in a card: its name, one short line on what it is for, its props, and its variations. With
// `skeleton` (the whole body) or `loadable` (Rows with their own), a Loading switch swaps them in the same place,
// to check that nothing moves when the data arrives.
export function Block({
  name,
  text,
  props,
  skeleton,
  loadable = false,
  children,
}: {
  name: string;
  text?: ReactNode;
  props?: string;
  skeleton?: ReactNode;
  loadable?: boolean;
  children: ReactNode;
}) {
  const all = useContext(SkeletonsContext);
  const [loading, setLoading] = useState(all);
  useEffect(() => setLoading(all), [all]);
  const canLoad = !!skeleton || loadable;
  return (
    <Card className="flex flex-col gap-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-[15px] font-semibold">{name}</h3>
          {text && <p className="text-[13px] text-muted">{text}</p>}
          {props && <p className="mt-1 font-mono text-[11px] text-muted">{props}</p>}
        </div>
        {canLoad && (
          <span className="flex shrink-0 items-center gap-1.5 text-[12px] text-muted">
            Loading
            <Switch size="sm" checked={loading} onChange={setLoading} label={`${name}: loading`} />
          </span>
        )}
      </div>
      <LoadingContext.Provider value={canLoad && loading}>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-4">{skeleton && loading ? skeleton : children}</div>
      </LoadingContext.Provider>
    </Card>
  );
}

// One variation of a block's component, its label beside it (above it on a phone). With `skeleton`, the block's
// Loading switch swaps it in.
export function Row({ label, skeleton, children }: { label: string; skeleton?: ReactNode; children: ReactNode }) {
  const loading = useContext(LoadingContext);
  return (
    <div className="flex w-full flex-col gap-2 sm:flex-row sm:items-start sm:gap-4">
      {/* As tall as a control, so the label lines up with the first line of what it names. */}
      <span className="w-24 shrink-0 text-[12px] text-muted sm:flex sm:min-h-[var(--control-h)] sm:items-center">{label}</span>
      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">{loading && skeleton ? skeleton : children}</div>
    </div>
  );
}

// Dashed frame for examples that need a container.
export function Frame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`w-full border border-dashed border-[var(--border)] rounded-xl ${className}`}>{children}</div>;
}

export const SITES = [
  { id: "academy", name: "Adrià's Academy", detail: "your academy" },
  { id: "learning", name: "My learning", detail: "your courses as a student" },
];
