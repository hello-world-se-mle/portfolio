import type { Span, Track } from "@/content/site";
import { NOW, spans } from "@/content/site";
import { months } from "@/lib/time";

export interface Placed extends Span {
  /** 0 is the lane nearest the axis line. */
  lane: number;
  /** Draw order across the whole chart, oldest first. */
  order: number;
}

/**
 * Pack one track's spans into as few lanes as possible. A span joins the
 * first lane whose last segment has already finished — so concurrent work
 * (WSOB and 0DTE both running now) stacks instead of overlapping.
 */
function pack(list: Span[]): Placed[] {
  const sorted = [...list].sort((a, b) => months(a.start) - months(b.start));
  const laneEnds: number[] = [];

  return sorted.map((span, order) => {
    const start = months(span.start);
    const end = months(span.end ?? NOW);
    let lane = laneEnds.findIndex((laneEnd) => laneEnd <= start);
    if (lane === -1) lane = laneEnds.length;
    laneEnds[lane] = end;
    return { ...span, lane, order };
  });
}

export function track(name: Track): Placed[] {
  return pack(spans.filter((s) => s.track === name));
}

export function laneCount(placed: Placed[]): number {
  return Math.max(...placed.map((p) => p.lane)) + 1;
}

/** Oldest-first index across both tracks, for staggering the draw-in. */
export function drawDelay(span: Span): number {
  const all = [...spans].sort((a, b) => months(a.start) - months(b.start));
  return all.findIndex((s) => s.id === span.id) * 0.09;
}
