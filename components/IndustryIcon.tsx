import type { Industry } from "@/content/industries";

/** Plan-view line icons, drawn in the same language as the hero floor plan. */
export function IndustryIcon({ industry, className = "" }: { industry: Industry; className?: string }) {
  const s = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" as const };
  return (
    <svg viewBox="0 0 48 48" aria-hidden className={className}>
      <rect x="2" y="2" width="44" height="44" rx="2" {...s} strokeOpacity={0.35} />
      {industry === "retail" && (
        <>
          <line x1="9" y1="15" x2="39" y2="15" {...s} />
          {[12, 17, 22, 27, 32, 37].map((x) => (
            <line key={x} x1={x} y1="11" x2={x} y2="19" {...s} />
          ))}
          <rect x="9" y="26" width="12" height="13" {...s} />
          <path d="M9 34 A6 6 0 0 0 15 28" {...s} strokeOpacity={0.6} />
          <rect x="27" y="30" width="12" height="7" {...s} />
        </>
      )}
      {industry === "fnb" && (
        <>
          <circle cx="24" cy="24" r="7" {...s} />
          <rect x="21" y="9" width="6" height="5" rx="1" {...s} />
          <rect x="21" y="34" width="6" height="5" rx="1" {...s} />
          <rect x="9" y="21" width="5" height="6" rx="1" {...s} />
          <rect x="34" y="21" width="5" height="6" rx="1" {...s} />
        </>
      )}
      {industry === "office" && (
        <>
          <rect x="8" y="10" width="14" height="9" {...s} />
          <rect x="26" y="10" width="14" height="9" {...s} />
          <circle cx="15" cy="24" r="3" {...s} />
          <circle cx="33" cy="24" r="3" {...s} />
          <rect x="12" y="31" width="24" height="9" rx="4.5" {...s} />
        </>
      )}
      {industry === "wellness" && (
        <>
          <rect x="9" y="9" width="12" height="30" rx="2" {...s} />
          <line x1="28" y1="24" x2="38" y2="24" {...s} />
          <rect x="25" y="19" width="3" height="10" rx="1" {...s} />
          <rect x="38" y="19" width="3" height="10" rx="1" {...s} />
        </>
      )}
    </svg>
  );
}
