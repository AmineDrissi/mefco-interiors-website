export interface FloorPlanGhostProps {
  className?: string;
}

/** Two-floor architectural line drawing. Designed to fill a tall column without letterboxing. */
export function FloorPlanGhost({ className = '' }: FloorPlanGhostProps) {
  return (
    <svg
      className={`fp-ghost ${className}`}
      viewBox="0 0 800 1100"
      preserveAspectRatio="xMidYMid meet"
      style={{ width: '100%', height: '100%', opacity: 0.2 }}
      aria-hidden="true"
    >
      <defs>
        <style>{`
          .fp-line { stroke: var(--bone); stroke-opacity: 0.9; stroke-width: 1.2; fill: none; }
          .fp-fill { fill: var(--bone); fill-opacity: 0.05; }
          .fp-acc  { stroke: var(--terracotta); stroke-opacity: 0.7; stroke-width: 1; fill: none; stroke-dasharray: 4 3; }
          .fp-txt  { fill: var(--bone); fill-opacity: 0.6; font-family: 'JetBrains Mono', monospace; font-size: 9px; letter-spacing: 0.12em; }
          .fp-txt-lg { fill: var(--bone); fill-opacity: 0.65; font-family: 'Instrument Serif', serif; font-style: italic; font-size: 18px; }
          .fp-txt-acc { fill: var(--terracotta); fill-opacity: 0.85; font-family: 'JetBrains Mono', monospace; font-size: 10px; letter-spacing: 0.14em; }
        `}</style>
      </defs>

      {/* ─── Upper floor ──────────────────────────────── */}
      <text className="fp-txt-lg" x="40" y="62">Level 02</text>
      <text className="fp-txt-acc" x="755" y="62" textAnchor="end">UPPER · MASTER</text>

      <rect className="fp-line fp-fill" x="40" y="90" width="720" height="370" />
      {/* Inner walls */}
      <line className="fp-line" x1="380" y1="90" x2="380" y2="320" />
      <line className="fp-line" x1="380" y1="320" x2="600" y2="320" />
      <line className="fp-line" x1="600" y1="320" x2="600" y2="460" />
      <line className="fp-line" x1="40" y1="260" x2="220" y2="260" />
      {/* Doors */}
      <path className="fp-line" d="M 220 260 A 30 30 0 0 1 250 290" />
      <path className="fp-line" d="M 380 240 A 30 30 0 0 0 410 270" />
      {/* Master bedroom */}
      <rect className="fp-line" x="430" y="120" width="200" height="80" />
      <rect className="fp-line" x="640" y="120" width="100" height="80" />
      <rect className="fp-line" x="430" y="220" width="80" height="80" />
      {/* Bath / dressing */}
      <rect className="fp-line" x="60" y="110" width="280" height="130" />
      <rect className="fp-line fp-fill" x="80" y="130" width="80" height="50" />
      <rect className="fp-line fp-fill" x="180" y="130" width="60" height="50" />
      <circle className="fp-line" cx="290" cy="160" r="22" />
      {/* Lower right room */}
      <rect className="fp-line" x="420" y="340" width="160" height="100" />
      <rect className="fp-line" x="60" y="290" width="280" height="150" />
      <line className="fp-line" x1="60" y1="370" x2="340" y2="370" />

      {/* Dim accents — upper */}
      <line className="fp-acc" x1="40" y1="76" x2="760" y2="76" />
      <text className="fp-txt" x="400" y="72" textAnchor="middle">12.4 M</text>
      <text className="fp-txt" x="55" y="105">SUITE 01</text>
      <text className="fp-txt" x="445" y="135">BEDROOM</text>
      <text className="fp-txt" x="55" y="285">BATH · DRESSING</text>
      <text className="fp-txt" x="435" y="355">BALCONY</text>

      {/* ─── Floor divider ───────────────────────────── */}
      <line className="fp-acc" x1="40" y1="510" x2="760" y2="510" />
      <text className="fp-txt-acc" x="400" y="506" textAnchor="middle">— GF —</text>

      {/* ─── Ground floor ────────────────────────────── */}
      <text className="fp-txt-lg" x="40" y="562">Level 01</text>
      <text className="fp-txt-acc" x="755" y="562" textAnchor="end">GROUND · LIVING</text>

      <rect className="fp-line fp-fill" x="40" y="590" width="720" height="430" />
      {/* Inner partitions */}
      <line className="fp-line" x1="320" y1="590" x2="320" y2="830" />
      <line className="fp-line" x1="320" y1="830" x2="560" y2="830" />
      <line className="fp-line" x1="560" y1="830" x2="560" y2="1020" />
      <line className="fp-line" x1="40" y1="770" x2="200" y2="770" />
      {/* Doors */}
      <path className="fp-line" d="M 200 770 A 30 30 0 0 1 230 800" />
      <path className="fp-line" d="M 320 750 A 30 30 0 0 0 350 780" />
      {/* Kitchen counters */}
      <rect className="fp-line fp-fill" x="60" y="610" width="40" height="140" />
      <rect className="fp-line fp-fill" x="60" y="610" width="240" height="40" />
      <rect className="fp-line fp-fill" x="160" y="680" width="120" height="50" />
      {/* Living */}
      <rect className="fp-line" x="380" y="630" width="160" height="60" />
      <rect className="fp-line" x="600" y="630" width="140" height="180" />
      <circle className="fp-line" cx="460" cy="750" r="34" />
      {/* Bedroom + bath */}
      <rect className="fp-line" x="360" y="860" width="170" height="120" />
      <rect className="fp-line" x="600" y="860" width="140" height="60" />

      <text className="fp-txt" x="60" y="788">KITCHEN</text>
      <text className="fp-txt" x="385" y="708">LIVING</text>
      <text className="fp-txt" x="615" y="715">DINING</text>
      <text className="fp-txt" x="380" y="900">SUITE 02</text>
      <text className="fp-txt" x="615" y="888">WC</text>

      {/* Outer dimension */}
      <line className="fp-acc" x1="780" y1="90" x2="780" y2="1020" />
      <text className="fp-txt" x="790" y="555" textAnchor="middle" transform="rotate(90 790 555)">
        18.7 M
      </text>

      {/* Footer key */}
      <line className="fp-line" x1="40" y1="1050" x2="100" y2="1050" />
      <line className="fp-line" x1="40" y1="1045" x2="40" y2="1055" />
      <line className="fp-line" x1="100" y1="1045" x2="100" y2="1055" />
      <text className="fp-txt" x="70" y="1075" textAnchor="middle">1 M</text>
      <text className="fp-txt" x="755" y="1075" textAnchor="end">PLAN · 1:100 · DRAFT</text>
    </svg>
  );
}
