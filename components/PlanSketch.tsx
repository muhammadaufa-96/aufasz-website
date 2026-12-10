/**
 * Hero line drawing: a conceptual GP clinic plan (1,400 sqft, three consultation rooms).
 * Illustration only, labelled as a concept sketch on the page. Draws itself once on load;
 * static when the visitor prefers reduced motion (see globals.css).
 */
type Labels = {
  reception: string;
  waiting: string;
  consult: string;
  treatment: string;
  dispensary: string;
  toilet: string;
  utility: string;
  entrance: string;
};

const P = { pathLength: 1 } as const;

export function PlanSketch({ labels, title }: { labels: Labels; title: string }) {
  const wall = { stroke: "var(--metal-line)", strokeWidth: 3, fill: "none" };
  const part = { stroke: "var(--metal-line)", strokeWidth: 1.5, fill: "none" };
  const fine = { stroke: "#8a90a3", strokeWidth: 1, fill: "none" };
  const label = "plan-label fill-silver font-sans";
  const d = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

  return (
    <svg viewBox="0 0 600 430" role="img" aria-label={title} className="plan-draw h-auto w-full">
      {/* dimension line */}
      <g style={d(0.2)}>
        <line x1="40" y1="20" x2="560" y2="20" {...fine} {...P} />
        <line x1="40" y1="12" x2="40" y2="28" {...fine} {...P} />
        <line x1="560" y1="12" x2="560" y2="28" {...fine} {...P} />
        <line x1="580" y1="40" x2="580" y2="380" {...fine} {...P} />
        <line x1="572" y1="40" x2="588" y2="40" {...fine} {...P} />
        <line x1="572" y1="380" x2="588" y2="380" {...fine} {...P} />
      </g>
      <text x="300" y="14" textAnchor="middle" fontSize="11" className={label} style={d(0.2)}>
        ≈ 1,400 sqft
      </text>

      {/* outer walls, with entrance gap on the front wall */}
      <path d="M150 380 H40 V40 H560 V380 H215" {...wall} {...P} style={d(0)} />

      {/* partitions */}
      <g style={d(0.35)}>
        <path d="M40 180 H140 M175 180 H260 M295 180 H380 M415 180 H560" {...part} {...P} />
        <path d="M160 40 V180 M280 40 V180 M400 40 V180" {...part} {...P} />
        <path d="M420 220 H448 M483 220 H560 M420 220 V380 M420 300 H560 M490 300 V380" {...part} {...P} />
      </g>

      {/* door swings */}
      <g style={d(0.7)}>
        <path d="M140 180 A35 35 0 0 0 175 145" {...fine} {...P} />
        <path d="M260 180 A35 35 0 0 0 295 145" {...fine} {...P} />
        <path d="M380 180 A35 35 0 0 0 415 145" {...fine} {...P} />
        <path d="M448 220 A35 35 0 0 1 483 255" {...fine} {...P} />
        <path d="M150 380 A65 65 0 0 1 215 315" {...fine} {...P} />
      </g>

      {/* reception counter and waiting chairs */}
      <g style={d(0.95)}>
        <path d="M330 240 H395 V300" {...part} {...P} />
        {[70, 105, 140, 175].map((x) => (
          <rect key={x} x={x} y="244" width="24" height="22" rx="3" {...fine} {...P} />
        ))}
        {[245, 280].map((x) => (
          <rect key={x} x={x} y="330" width="24" height="22" rx="3" {...fine} {...P} />
        ))}
        {/* consult desks */}
        {[60, 180, 300].map((x) => (
          <rect key={x} x={x} y="70" width="60" height="28" {...fine} {...P} />
        ))}
        {/* treatment couch */}
        <rect x="440" y="70" width="34" height="80" rx="4" {...fine} {...P} />
      </g>

      <g className="text-[11px]" fontSize="11">
        <text x="100" y="130" textAnchor="middle" className={label} style={d(0.3)}>{labels.consult} 1</text>
        <text x="220" y="130" textAnchor="middle" className={label} style={d(0.35)}>{labels.consult} 2</text>
        <text x="340" y="130" textAnchor="middle" className={label} style={d(0.4)}>{labels.consult} 3</text>
        <text x="510" y="130" textAnchor="middle" className={label} style={d(0.45)}>{labels.treatment}</text>
        <text x="160" y="300" textAnchor="middle" className={label} style={d(0.5)}>{labels.waiting}</text>
        <text x="362" y="330" textAnchor="middle" className={label} style={d(0.55)}>{labels.reception}</text>
        <text x="490" y="265" textAnchor="middle" className={label} style={d(0.6)}>{labels.dispensary}</text>
        <text x="455" y="345" textAnchor="middle" className={label} style={d(0.65)}>{labels.toilet}</text>
        <text x="525" y="345" textAnchor="middle" className={label} style={d(0.7)}>{labels.utility}</text>
        <text x="182" y="410" textAnchor="middle" className={label} style={d(0.75)}>↑ {labels.entrance}</text>
      </g>
    </svg>
  );
}
