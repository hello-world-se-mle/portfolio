"use client";

import { useEffect, useState } from "react";
import { NOW, YEARS } from "@/content/site";
import { type Placed, track } from "@/lib/lanes";
import { drawDelay } from "@/lib/lanes";
import { pct, range, widthPct } from "@/lib/time";

const decisions = track("decisions");
const products = track("products");
const all = [...decisions, ...products];

/** Rail geometry, in px from the left edge of the rail column. */
const AXIS_X = 54;
const LANE_GAP = 11;
const BAR = 3;

/**
 * The timeline, run vertically down the left of the page.
 *
 * Time reads top to bottom, the same direction as the scroll, so the reader
 * moves through the years by moving through the page. Analysis sits left of
 * the axis and products sits right of it; whichever one the current section
 * is about lights up.
 */
export function VerticalTimeline() {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    let frame = 0;

    const measure = () => {
      frame = 0;
      const middle = window.innerHeight / 2;
      let best: string | null = null;
      let bestDistance = Infinity;

      document.querySelectorAll<HTMLElement>("[data-span]").forEach((el) => {
        const box = el.getBoundingClientRect();
        if (box.bottom < 0 || box.top > window.innerHeight) return;
        const distance = Math.abs(box.top + box.height / 2 - middle);
        if (distance < bestDistance) {
          bestDistance = distance;
          best = el.dataset.span ?? null;
        }
      });

      setActiveId(best);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const active = all.find((s) => s.id === activeId) ?? null;
  const accent = (t: Placed["track"]) =>
    t === "decisions" ? "var(--decisions)" : "var(--products)";

  /**
   * Distance from the top of the rail. The axis runs newest-first, matching
   * the page, which is ordered newest work first — so scrolling down and the
   * marker moving down mean the same thing.
   */
  const y = (ym: string) => 100 - pct(ym);

  const segment = (span: Placed) => {
    const isActive = span.id === activeId;
    const left =
      span.track === "decisions"
        ? AXIS_X - 8 - span.lane * LANE_GAP - BAR
        : AXIS_X + 8 + span.lane * LANE_GAP;

    return (
      <button
        key={span.id}
        type="button"
        onClick={() =>
          document
            .getElementById(span.section ?? span.id)
            ?.scrollIntoView({ block: "start", behavior: "smooth" })
        }
        aria-label={`${span.org}, ${range(span.start, span.end)}`}
        className="absolute cursor-pointer"
        style={{
          left,
          width: BAR + 6,
          top: `${y(span.end ?? NOW)}%`,
          height: `${widthPct(span.start, span.end)}%`,
        }}
      >
        <span
          className="seg-draw absolute inset-y-0 left-0 block transition-[width,opacity] duration-200"
          style={{
            background: accent(span.track),
            width: isActive ? BAR + 2 : BAR,
            opacity: activeId && !isActive ? 0.3 : 1,
            animationDelay: `${drawDelay(span)}s`,
          }}
        />
        {!span.end && (
          <span
            className="seg-label absolute top-0 block size-[7px] -translate-y-1/2 rounded-full"
            style={{
              left: (BAR - 7) / 2,
              background: accent(span.track),
              opacity: activeId && !isActive ? 0.3 : 1,
              animationDelay: `calc(${drawDelay(span)}s + 0.6s)`,
            }}
          />
        )}
      </button>
    );
  };

  return (
    <div className="sticky top-0 flex h-screen flex-col justify-center">
      {/* What the reader is currently looking at, named. */}
      <div className="mb-7 min-h-[3.25rem] font-mono text-[11px] leading-[1.45]">
        <p style={{ color: active ? accent(active.track) : "var(--faint)" }}>
          {active ? active.org : "timeline"}
        </p>
        <p className="mt-0.5 text-faint">
          {active ? range(active.start, active.end) : "2022 — now"}
        </p>
      </div>

      <div className="relative h-[60vh]">
        {/* Axis */}
        <span
          aria-hidden
          className="absolute inset-y-0 w-px bg-rule"
          style={{ left: AXIS_X }}
        />

        {/* Years */}
        {YEARS.map((year) => (
          <span
            key={year}
            aria-hidden
            className="absolute font-mono text-[10px] text-faint"
            style={{
              top: `${y(`${year}-01`)}%`,
              left: 0,
              width: AXIS_X - 16,
              textAlign: "right",
              transform: "translateY(-50%)",
            }}
          >
            {year}
          </span>
        ))}
        {YEARS.map((year) => (
          <span
            key={`tick-${year}`}
            aria-hidden
            className="absolute h-px bg-rule"
            style={{ top: `${y(`${year}-01`)}%`, left: AXIS_X - 5, width: 5 }}
          />
        ))}

        {/* Now */}
        <span
          aria-hidden
          className="absolute h-px bg-rule"
          style={{ top: `${y(NOW)}%`, left: AXIS_X - 5, right: 0 }}
        />

        {all.map(segment)}
      </div>

      <ul className="mt-7 space-y-0.5 font-mono text-[10px] leading-[1.6]">
        <li className="text-decisions">decisions</li>
        <li className="text-products">products</li>
      </ul>
    </div>
  );
}
