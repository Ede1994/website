import type { Activity } from "../data/activities";

/** Newest years first; use confirmed within-year chronology when available. */
export function groupActivitiesByYear(items: readonly Activity[]) {
  const years = [...new Set(items.map((item) => item.year))]
    .sort((a, b) => (b ?? -Infinity) - (a ?? -Infinity));
  return years.map((year) => ({
    year,
    items: items.filter((item) => item.year === year)
      .sort((a, b) => (b.orderInYear ?? 0) - (a.orderInYear ?? 0)),
  }));
}
