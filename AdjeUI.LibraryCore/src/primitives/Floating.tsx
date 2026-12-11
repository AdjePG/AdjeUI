import { forwardRef, type HTMLAttributes } from "react";

// What floats over the page (a notice, a bar held at the foot, a quiz's bar): one surface, one shadow, one way
// in, whatever it holds. Where it sits (fixed, sticky, in a stack) is the caller's; this is only the box.
//
//   <Floating size="md" className="flex items-center gap-3 py-2.5 pl-4 pr-2.5">Unsaved changes …</Floating>
//   <button className={`${floatingCls("sm")} …`}>  for a box that is not a div

/** How wide it may grow: `sm` a notice (360px), `md` a bar (576px), `lg` a wide bar (768px), `full` all its container gives. */
export type FloatingSize = "sm" | "md" | "lg" | "full";

const WIDTH: Record<FloatingSize, string> = {
  sm: "max-w-[360px]",
  md: "max-w-xl",
  lg: "max-w-3xl",
  full: "",
};

/** Floating's classes, for a box that has to be another element (a button) or floats only sometimes. */
export function floatingCls(size: FloatingSize = "md"): string {
  return `card blue-shadow toast-in pointer-events-auto w-full ${WIDTH[size]}`;
}

export const Floating = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement> & { size?: FloatingSize }>(function Floating(
  { size = "md", className = "", children, ...rest },
  ref,
) {
  return (
    <div ref={ref} {...rest} className={`${floatingCls(size)} ${className}`}>
      {children}
    </div>
  );
});
