import { execSync } from "node:child_process";
import { writeFileSync } from "node:fs";

const REPO = "/Users/ting/github/alpaca";
// 26 whole weeks, Sunday-aligned, ending the Saturday after the last commit.
const START = "2026-01-25";
const END = "2026-07-25";

const raw = execSync(`git log --format='%ad' --date=format:'%Y-%m-%d %H %u'`, {
  cwd: REPO,
  encoding: "utf8",
});

const byDay = {};
let total = 0;
let weekend = 0;
let night = 0;

for (const line of raw.trim().split("\n")) {
  const [date, hour, dow] = line.split(" ");
  if (date < START || date > END) continue;
  byDay[date] = (byDay[date] ?? 0) + 1;
  total += 1;
  if (Number(dow) >= 6) weekend += 1;
  const h = Number(hour);
  if (h >= 22 || h <= 1) night += 1;
}

const days = Object.keys(byDay).sort();
const peakDay = days.reduce((a, b) => (byDay[b] > byDay[a] ? b : a));

const body = `/**
 * Commits per day to the trading platform monorepo, over the last six months.
 *
 * Generated from the repository's own git history — the repo is private, so
 * this is a snapshot baked in at authoring time rather than a live feed.
 * Regenerate with scripts/gen-commits.mjs.
 */

/** Sunday-aligned window covered by the grid. */
export const WINDOW = { start: "${START}", end: "${END}" } as const;

/** Date (YYYY-MM-DD) to number of commits. Days with none are absent. */
export const byDay: Record<string, number> = {
${days.map((d) => `  "${d}": ${byDay[d]},`).join("\n")}
};

export const commits = {
  total: ${total},
  activeDays: ${days.length},
  busiestDay: { date: "${peakDay}", count: ${byDay[peakDay]} },
  weekendShare: ${(weekend / total).toFixed(3)},
  /** Share of commits landing between 10pm and 2am. */
  nightShare: ${(night / total).toFixed(3)},
};
`;

writeFileSync("/Users/ting/github/personal-porfolio/src/content/commits.ts", body);
console.log({ total, activeDays: days.length, peakDay, count: byDay[peakDay] });
console.log("weekend", (weekend / total).toFixed(3), "night", (night / total).toFixed(3));
