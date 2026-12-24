/** The fewest pieces in sight, however narrow it gets. */
const FEWEST = 3;

/**
 * Which of a StepBar's `count` pieces are in sight: as many as fit in `width` px at `min` px each with `gap` between
 * them, never under three, with the `current` one in the middle except at either end. All of them until `width` is known.
 */
export function stepWindow({ count, current, width, min, gap }: { count: number; current: number; width: number; min: number; gap: number }): { first: number; shown: number } {
  const fit = width > 0 ? Math.floor((width + gap) / (min + gap)) : count;
  const shown = Math.min(Math.max(fit, FEWEST), count);
  const first = Math.min(Math.max(current - Math.floor((shown - 1) / 2), 0), count - shown);
  return { first, shown };
}
