/**
 * Every fact on this site lives here.
 *
 * Dates are `YYYY-MM`. Build dates come from the git history of the
 * trading monorepo, so the timeline is sourced rather than remembered.
 */

export type Track = "analysis" | "shipping";

export interface Span {
  /** Also the DOM id of the section this span belongs to. */
  id: string;
  track: Track;
  org: string;
  role: string;
  /** What the chart calls it. Short enough to sit in a narrow segment. */
  short: string;
  /** Section this segment scrolls to. Defaults to `id`. */
  section?: string;
  start: string;
  /** Omitted means "still running". */
  end?: string;
}

/** The window the axis covers. Padded either side so nothing sits on the edge. */
export const DOMAIN = { start: "2021-09", end: "2026-10" } as const;

/** Today, as far as the site is concerned. Bump when you update the page. */
export const NOW = "2026-07";

export const person = {
  // TODO: confirm the full name and how you want it set.
  name: "Ting Su",
  title: "Data Scientist & Software Engineer",
  credential: "Ph.D., Biomedical Engineering",
  location: "Austin, Texas",
  email: "my0dteoptions@gmail.com",
  // TODO: confirm these two.
  linkedin: "https://www.linkedin.com/in/",
  github: "https://github.com/hello-world-se-mle",
};

export const spans: Span[] = [
  {
    id: "genome",
    track: "analysis",
    org: "UT Southwestern",
    role: "Data Scientist, intern",
    short: "UTSW",
    start: "2022-01",
    end: "2022-08",
  },
  {
    id: "growth",
    track: "analysis",
    org: "Meds.com",
    role: "Data Scientist",
    short: "Meds.com",
    start: "2022-09",
    end: "2026-04",
  },
  {
    id: "monitoring",
    track: "analysis",
    org: "Meds.com",
    role: "Senior Data Scientist",
    short: "Senior DS",
    start: "2026-04",
  },
  {
    id: "wsob",
    track: "shipping",
    org: "Wall Street Option Bets",
    role: "wallstreetoptionbets.com",
    short: "WSOB",
    start: "2026-02",
  },
  {
    id: "dte",
    track: "shipping",
    org: "My 0DTE Options",
    role: "my0dteoptions.com",
    short: "My 0DTE Options",
    start: "2026-03",
  },
];

/** Years drawn as ticks under the axis. */
export const YEARS = [2022, 2023, 2024, 2025, 2026];
