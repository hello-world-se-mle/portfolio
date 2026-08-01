import { NOW, YEARS } from "@/content/site";
import { drawDelay, laneCount, type Placed, track } from "@/lib/lanes";
import { pct, range, widthPct } from "@/lib/time";

const LANE_H = "1.5rem";

/**
 * The timeline for narrow screens.
 *
 * The sticky rail needs a left margin that a phone doesn't have, so on mobile
 * the same two tracks lie down and run across once, near the top. It makes the
 * argument — analysis above the axis, shipping below — without the room the
 * vertical version needs.
 */
function Segment({ span }: { span: Placed }) {
  const above = span.track === "analysis";
  const color = above ? "var(--analysis)" : "var(--shipping)";

  return (
    <div
      className={`absolute ${above ? "bottom-0" : "top-0"}`}
      style={{
        left: `${pct(span.start)}%`,
        width: `${widthPct(span.start, span.end)}%`,
      }}
      title={`${span.org} — ${span.role} · ${range(span.start, span.end)}`}
    >
      <span className="relative block">
        <span
          className="seg-grow block h-[3px]"
          style={{ background: color, animationDelay: `${drawDelay(span)}s` }}
        />
        {!span.end && (
          <span
            className="absolute top-1/2 right-0 block size-[6px] -translate-y-1/2 translate-x-1/2 rounded-full"
            style={{ background: color }}
          />
        )}
      </span>
    </div>
  );
}

function Lanes({ placed }: { placed: Placed[] }) {
  const count = laneCount(placed);
  const above = placed[0]?.track === "analysis";
  const order = above
    ? [...Array(count).keys()].reverse()
    : [...Array(count).keys()];

  return (
    <div>
      {order.map((lane) => (
        <div key={lane} className="relative" style={{ height: LANE_H }}>
          {placed
            .filter((p) => p.lane === lane)
            .map((p) => (
              <Segment key={p.id} span={p} />
            ))}
        </div>
      ))}
    </div>
  );
}

export function TimelineStrip() {
  return (
    <figure className="md:hidden">
      <div className="relative">
        <span
          aria-hidden
          className="absolute inset-y-0 w-px bg-rule"
          style={{ left: `${pct(NOW)}%` }}
        />

        <Lanes placed={track("analysis")} />

        <div className="relative h-px bg-rule">
          {YEARS.map((year) => (
            <span
              key={year}
              aria-hidden
              className="absolute top-0 h-[4px] w-px bg-rule"
              style={{ left: `${pct(`${year}-01`)}%` }}
            />
          ))}
        </div>

        <div className="relative h-4">
          {YEARS.map((year) => (
            <span
              key={year}
              aria-hidden
              className="absolute top-[5px] font-mono text-[9px] text-faint"
              style={{ left: `${pct(`${year}-01`)}%` }}
            >
              {year}
            </span>
          ))}
        </div>

        <Lanes placed={track("shipping")} />
      </div>

      <figcaption className="mt-3 flex gap-x-4 font-mono text-[10px] text-graphite">
        <span className="text-analysis">analysis</span>
        <span className="text-shipping">shipping</span>
      </figcaption>
    </figure>
  );
}
