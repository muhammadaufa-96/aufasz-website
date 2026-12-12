"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  /** Text alternative for the whole clip. */
  label: string;
  /** Short on-video badge, e.g. "Concept illustration (AI)". */
  badge: string;
};

/**
 * Homepage hero clip: the architect's line drawing turning into a finished room.
 * Plays once on load and rests on the finished frame (one orchestrated moment, no loop).
 * With prefers-reduced-motion it never plays and shows the finished frame as a still.
 */
export function HeroVideo({ label, badge }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) {
      setStill(true);
      return;
    }
    ref.current?.play().catch(() => setStill(true));
  }, []);

  return (
    <div className="relative aspect-video overflow-hidden rounded-2xl bg-midnight-2 ring-1 ring-white/10">
      {still ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src="/hero/concept-end.jpg" alt={label} width={1600} height={900} className="h-full w-full object-cover" />
      ) : (
        <video
          ref={ref}
          aria-label={label}
          muted
          playsInline
          preload="auto"
          poster="/hero/concept-start.jpg"
          width={1600}
          height={900}
          className="h-full w-full object-cover"
        >
          <source src="/hero/concept.webm" type="video/webm" />
          <source src="/hero/concept.mp4" type="video/mp4" />
        </video>
      )}
      <span className="absolute left-3 top-3 rounded-full bg-midnight/80 px-3 py-1 text-[0.78rem] text-silver backdrop-blur-sm">
        {badge}
      </span>
    </div>
  );
}
