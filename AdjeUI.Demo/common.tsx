import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { Overline, Switch } from "../AdjeUI.LibraryCore/src";

// Pieces shared by every section of the demo.

export function Section({ id, title, subtitle, children }: { id: string; title: string; subtitle: string; children: ReactNode }) {
  return (
    <section id={id} className="flex flex-col gap-3 scroll-mt-20">
      <div>
        <h2 className="text-lg font-bold">{title}</h2>
        <p className="text-[13px] text-muted">{subtitle}</p>
      </div>
      {children}
    </section>
  );
}

// Whether every block shows its skeleton: the switch in the page header turns them all; each block also has its own.
export const SkeletonsContext = createContext(false);

// A demo block. With `skeleton`, a switch beside its name swaps the component for its skeleton in the same place,
// to check that nothing moves when the data arrives.
export function Block({ name, skeleton, children }: { name: string; skeleton?: ReactNode; children: ReactNode }) {
  const all = useContext(SkeletonsContext);
  const [loading, setLoading] = useState(all);
  useEffect(() => setLoading(all), [all]);
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-start justify-between gap-3">
        <Overline>{name}</Overline>
        {skeleton && (
          <span className="flex shrink-0 items-center gap-1.5 text-[12px] text-muted">
            Loading
            <Switch size="sm" checked={loading} onChange={setLoading} label={`${name}: loading`} />
          </span>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-2">{skeleton && loading ? skeleton : children}</div>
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
