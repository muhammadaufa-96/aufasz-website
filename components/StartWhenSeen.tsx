"use client";

import { useEffect, useRef, type ReactNode } from "react";

/*
  Holds the CSS animations inside it (via [data-wait]) until the block is on
  screen, so a reveal below the fold on phones still plays when it is seen.
  Without JavaScript nothing is held and the animation simply runs on load.
*/
export function StartWhenSeen({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.dataset.wait = "";
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.intersectionRatio >= 0.8) {
          delete el.dataset.wait;
          io.disconnect();
        }
      },
      { threshold: [0, 0.8, 1] },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
