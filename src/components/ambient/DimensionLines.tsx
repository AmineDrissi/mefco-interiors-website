export interface DimensionLinesProps {
  t?: number;
  stage?: number;
}

/** Animated architectural callouts overlaid on the kitchen frames. */
export function DimensionLines({ t = 0, stage = 0 }: DimensionLinesProps) {
  const visible = t > 0.02;
  const drawT = Math.max(0, Math.min(1, (t - 0.05) * 1.3));

  const showTop = stage >= 0;
  const showRight = stage >= 0.15;
  const showIsland = stage >= 0.55;
  const showCeiling = stage >= 0.35;

  return (
    <svg
      className="dim-svg"
      viewBox="0 0 1672 941"
      preserveAspectRatio="xMidYMid meet"
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        opacity: visible ? 1 : 0,
        transition: 'opacity 480ms ease',
      }}
      aria-hidden="true"
    >
      <defs>
        <style>{`
          .dim-line, .dim-tick { stroke: var(--terracotta); stroke-opacity: 0.7; stroke-width: 1.2; fill: none; }
          .dim-line-bone { stroke: var(--bone); stroke-opacity: 0.45; }
          .dim-txt { fill: var(--bone); font-family: 'JetBrains Mono', monospace; font-size: 18px; letter-spacing: 0.08em; }
          .dim-txt-terra { fill: var(--terracotta); font-family: 'JetBrains Mono', monospace; font-size: 16px; letter-spacing: 0.08em; }
        `}</style>
      </defs>

      {showTop && (
        <g style={{ opacity: drawT, transition: 'opacity 700ms ease' }}>
          <line className="dim-line" x1="280" y1="120" x2={280 + 1100 * drawT} y2="120" />
          <line className="dim-tick" x1="280" y1="105" x2="280" y2="135" />
          <line className="dim-tick" x1="1380" y1="105" x2="1380" y2="135" />
          <text className="dim-txt" x="830" y="106" textAnchor="middle">4870 mm</text>
        </g>
      )}

      {showRight && (
        <g style={{ opacity: Math.max(0, Math.min(1, (t - 0.15) * 2)), transition: 'opacity 700ms ease' }}>
          <line
            className="dim-line-bone"
            x1="1500"
            y1="180"
            x2="1500"
            y2={180 + 600 * Math.min(1, (t - 0.15) * 2)}
          />
          <line className="dim-tick" x1="1485" y1="180" x2="1515" y2="180" />
          <line className="dim-tick" x1="1485" y1="780" x2="1515" y2="780" />
          <text className="dim-txt" x="1520" y="490" transform="rotate(90 1520 490)" textAnchor="middle">
            2980 mm
          </text>
        </g>
      )}

      {showCeiling && (
        <g style={{ opacity: Math.max(0, Math.min(1, (t - 0.35) * 2)), transition: 'opacity 600ms ease' }}>
          <line className="dim-line" x1="180" y1="200" x2="280" y2="170" />
          <circle cx="180" cy="200" r="3" fill="#C46640" />
          <text className="dim-txt-terra" x="50" y="195">
            H - 2700
          </text>
        </g>
      )}

      {showIsland && (
        <g style={{ opacity: Math.max(0, Math.min(1, (t - 0.55) * 2)), transition: 'opacity 600ms ease' }}>
          <line className="dim-line" x1="690" y1="630" x2="540" y2="780" />
          <circle cx="690" cy="630" r="3" fill="#C46640" />
          <text className="dim-txt-terra" x="320" y="800">
            ISLAND - 2400 x 900
          </text>
        </g>
      )}

      <g transform="translate(60, 870)" style={{ opacity: 0.55 }}>
        <line className="dim-line-bone" x1="0" y1="0" x2="100" y2="0" />
        <line className="dim-tick" x1="0" y1="-5" x2="0" y2="5" />
        <line className="dim-tick" x1="100" y1="-5" x2="100" y2="5" />
        <text className="dim-txt" x="50" y="-12" textAnchor="middle" style={{ fontSize: 14 }}>
          1 M
        </text>
      </g>
    </svg>
  );
}
