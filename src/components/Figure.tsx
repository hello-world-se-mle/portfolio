import type { ReactNode } from "react";
import type { Track } from "@/content/site";

function accent(track: Track) {
  return track === "decisions" ? "var(--decisions)" : "var(--products)";
}

/**
 * A block of prose with an optional margin note.
 *
 * Notes carry the measurements — counts, stacks, dates — the way a figure
 * annotates its own data, so the prose never has to stop for a statistic.
 */
export function Row({
  note,
  children,
}: {
  note?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="grid gap-x-10 gap-y-1.5 md:grid-cols-[minmax(0,58ch)_minmax(0,1fr)]">
      <div className="text-[1.0625rem] leading-[1.65] text-ink/85">
        {children}
      </div>
      {note && (
        <aside className="font-mono text-[11px] leading-[1.7] tracking-[0.02em] text-graphite md:relative md:pt-[0.45rem] md:pl-6 md:before:absolute md:before:top-[1.05rem] md:before:left-0 md:before:h-px md:before:w-4 md:before:bg-rule">
          {note}
        </aside>
      )}
    </div>
  );
}

export function Section({
  id,
  track,
  kicker,
  title,
  href,
  children,
}: {
  id: string;
  track: Track;
  /** The date range. Real information, which is why it replaces a number. */
  kicker: string;
  title: string;
  href?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      data-span={id}
      className="scroll-mt-20 border-t border-rule pt-8 md:pt-10"
    >
      <div className="grid gap-x-10 gap-y-3 md:grid-cols-[minmax(0,58ch)_minmax(0,1fr)]">
        <div>
          <p
            className="font-mono text-[11px] tracking-[0.16em] uppercase"
            style={{ color: accent(track) }}
          >
            {track} · {kicker}
          </p>
          <h2 className="mt-3 font-display text-[clamp(1.9rem,4.2vw,2.9rem)] leading-[1.08] tracking-[-0.01em]">
            {title}
          </h2>
          {href && (
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-block font-mono text-[12px] text-graphite underline decoration-rule underline-offset-4 transition-colors hover:text-ink hover:decoration-current"
            >
              {href.replace("https://", "")} ↗
            </a>
          )}
        </div>
      </div>
      <div className="mt-7 space-y-5 pb-16 md:pb-24">{children}</div>
    </section>
  );
}
