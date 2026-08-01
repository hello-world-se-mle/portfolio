"use client";

import { useEffect, useState } from "react";

/**
 * Appears once the reader is into the second half of the page.
 *
 * The scroll itself is left to CSS `scroll-behavior`, which the reduced-motion
 * rule already turns off — so passing no `behavior` here means the button
 * honours that preference for free.
 */
export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let frame = 0;

    const measure = () => {
      frame = 0;
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      setVisible(scrollable > 0 && window.scrollY / scrollable > 0.5);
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

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0 })}
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
      className={`fixed right-5 bottom-5 z-50 rounded-[2px] border border-rule bg-paper/90 px-3 py-2 font-mono text-[11px] tracking-[0.02em] text-graphite backdrop-blur-sm transition-all duration-300 hover:border-graphite hover:text-ink md:right-8 md:bottom-8 ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-2 opacity-0"
      }`}
    >
      ↑ top
    </button>
  );
}
