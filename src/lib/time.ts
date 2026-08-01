import { DOMAIN, NOW } from "@/content/site";

/** `YYYY-MM` → months since year zero. Good enough for a fixed domain. */
export function months(ym: string): number {
  const [y, m] = ym.split("-").map(Number);
  return y * 12 + (m - 1);
}

const START = months(DOMAIN.start);
const TOTAL = months(DOMAIN.end) - START;

/** `YYYY-MM` → 0–100, its position along the axis as a percentage. */
export function pct(ym: string): number {
  return ((months(ym) - START) / TOTAL) * 100;
}

/** Percentage width of a span, treating an open end as "runs to now". */
export function widthPct(start: string, end?: string): number {
  return pct(end ?? NOW) - pct(start);
}

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

/** `2026-03` → `Mar 2026`. */
export function label(ym: string): string {
  const [y, m] = ym.split("-").map(Number);
  return `${MONTH_NAMES[m - 1]} ${y}`;
}

/** `Mar 2026 — now` */
export function range(start: string, end?: string): string {
  return `${label(start)} — ${end ? label(end) : "now"}`;
}
