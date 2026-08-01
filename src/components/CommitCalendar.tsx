import { byDay, WINDOW } from "@/content/commits";
import { person } from "@/content/site";

const WEEKS = 26;
const ROWS = 7;
/** Width of the weekday-label column, in px. Everything else is fluid. */
const GUTTER = 24;

const MONTHS = [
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

function addDays(iso: string, n: number): string {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

/** Five buckets, the same shape GitHub uses. */
function level(count: number): number {
  if (!count) return 0;
  if (count <= 2) return 1;
  if (count <= 5) return 2;
  if (count <= 9) return 3;
  return 4;
}

/** Empty days take the page's own hairline colour; the rest take the ramp. */
const RAMP = [
  "var(--rule)",
  "var(--commit-1)",
  "var(--commit-2)",
  "var(--commit-3)",
  "var(--commit-4)",
];

function Cell({ date }: { date: string }) {
  const count = byDay[date] ?? 0;
  return (
    <span
      title={`${count || "No"} commit${count === 1 ? "" : "s"} on ${date}`}
      className="block aspect-square rounded-[2px]"
      style={{ background: RAMP[level(count)] }}
    />
  );
}

export function CommitCalendar() {
  const weeks = Array.from({ length: WEEKS }, (_, w) =>
    Array.from({ length: ROWS }, (_, d) => addDays(WINDOW.start, w * 7 + d)),
  );

  // A month label sits above the first week that starts in that month —
  // unless the window opens mid-month and the next label would crowd it.
  const monthTicks: { week: number; label: string }[] = [];
  let lastMonth = "";
  weeks.forEach((week, i) => {
    const month = week[0].slice(5, 7);
    if (month === lastMonth) return;
    lastMonth = month;
    const previous = monthTicks[monthTicks.length - 1];
    if (previous && i - previous.week < 3) monthTicks.pop();
    monthTicks.push({ week: i, label: MONTHS[Number(month) - 1] });
  });

  return (
    <figure>
      {/* The grid is fluid: columns are fractions of the available width and
          the cells stay square, so it fits a phone without scrolling. */}
      <div className="w-full max-w-[520px]">
        <div
          className="relative mb-1.5 h-3.5"
          style={{ marginLeft: GUTTER + 6 }}
          aria-hidden
        >
          {monthTicks.map(({ week, label }) => (
            <span
              key={label + week}
              className="absolute font-mono text-[10px] text-faint"
              style={{ left: `${(week / WEEKS) * 100}%` }}
            >
              {label}
            </span>
          ))}
        </div>

        <div className="flex gap-1.5">
          <div
            className="relative shrink-0"
            style={{ width: GUTTER }}
            aria-hidden
          >
            {(
              [
                [1, "Mon"],
                [3, "Wed"],
                [5, "Fri"],
              ] as const
            ).map(([row, label]) => (
              <span
                key={label}
                className="absolute right-0 -translate-y-1/2 font-mono text-[9px] text-faint"
                style={{ top: `${((row + 0.5) / ROWS) * 100}%` }}
              >
                {label}
              </span>
            ))}
          </div>

          <div
            className="grid min-w-0 flex-1 grid-flow-col gap-[2px] md:gap-[3px]"
            style={{
              gridTemplateColumns: `repeat(${WEEKS}, minmax(0, 1fr))`,
              gridTemplateRows: `repeat(${ROWS}, minmax(0, 1fr))`,
            }}
            aria-hidden
          >
            {weeks.map((week) =>
              week.map((date) => <Cell key={date} date={date} />),
            )}
          </div>
        </div>

        <div
          className="mt-3 flex items-center justify-end gap-1.5 font-mono text-[10px] text-faint"
          aria-hidden
        >
          <span>Less</span>
          {RAMP.map((background, i) => (
            <span
              key={i}
              className="block size-2.5 rounded-[2px]"
              style={{ background }}
            />
          ))}
          <span>More</span>
        </div>
      </div>

      <figcaption className="mt-5">
        <a
          href={person.github}
          target="_blank"
          rel="noreferrer"
          className="font-mono text-[11px] text-graphite underline decoration-rule underline-offset-4 transition-colors hover:text-ink hover:decoration-current"
        >
          {person.github.replace("https://", "")} ↗
        </a>
      </figcaption>
    </figure>
  );
}
