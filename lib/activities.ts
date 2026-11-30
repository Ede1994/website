import type { Activity } from "../data/activities";

/** Newest years first; unknown dates stay explicitly undated. */
export function groupActivitiesByYear(items: readonly Activity[]) {
  const years = [...new Set(items.map((item) => item.year))]
    .sort((a, b) => (b ?? -Infinity) - (a ?? -Infinity));
  return years.map((year) => ({ year, items: items.filter((item) => item.year === year) }));
}
