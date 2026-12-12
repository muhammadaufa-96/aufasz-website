import type { CSSProperties } from "react";
import { HERO_LINES } from "./hero-lines";
import { StartWhenSeen } from "./StartWhenSeen";

type Props = { alt: string };

/*
  Homepage hero: the line drawing of a real Enoxin space (the Luma Clinic lounge) draws
  itself, then the handover photo of the same room wipes in under it. Pure CSS,
  plays once when it comes into view; with reduced motion the photo is shown straight away.
  The lines are traced from the photo, so they line up with the real room.
*/
export function HeroReveal({ alt }: Props) {
  return (
    <StartWhenSeen className="hero-reveal relative aspect-video overflow-hidden rounded-2xl bg-midnight-2 ring-1 ring-white/10">
      <img
        src="/hero/luma-lounge-1600.jpg"
        srcSet="/hero/luma-lounge-960.jpg 960w, /hero/luma-lounge-1600.jpg 1600w"
        sizes="(min-width: 1024px) 560px, 100vw"
        alt={alt}
        width={1600}
        height={900}
        fetchPriority="high"
        className="hero-photo absolute inset-0 h-full w-full object-cover"
      />
      <svg
        viewBox="0 0 1600 900"
        aria-hidden="true"
        className="hero-lines absolute inset-0 h-full w-full"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {HERO_LINES.map(([d, delay], i) => (
          <path key={i} d={d} pathLength={1} style={{ "--d": `${delay}s` } as CSSProperties} />
        ))}
      </svg>
    </StartWhenSeen>
  );
}
