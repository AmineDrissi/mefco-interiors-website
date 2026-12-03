export interface BlueprintGridProps {
  progress?: number;
  opacity?: number;
}

/** Faint architectural grid that drifts on scroll. */
export function BlueprintGrid({ progress = 0, opacity = 0.18 }: BlueprintGridProps) {
  const off = progress * 80;
  return (
    <svg
      className="bp-grid"
      width="100%"
      height="100%"
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity }}
      aria-hidden="true"
    >
      <defs>
        <pattern
          id="bp-fine"
          width="40"
          height="40"
          patternUnits="userSpaceOnUse"
          patternTransform={`translate(${off * 0.3}, ${off * 0.5})`}
        >
          <path
            d="M 40 0 L 0 0 0 40"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.4"
            strokeOpacity="0.45"
          />
        </pattern>
        <pattern
          id="bp-coarse"
          width="200"
          height="200"
          patternUnits="userSpaceOnUse"
          patternTransform={`translate(${off * 0.3}, ${off * 0.5})`}
        >
          <path
            d="M 200 0 L 0 0 0 200"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.7"
            strokeOpacity="0.7"
          />
        </pattern>
        <radialGradient id="bp-fade" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000" stopOpacity="1" />
        </radialGradient>
        <mask id="bp-mask">
          <rect width="100%" height="100%" fill="#fff" />
          <rect width="100%" height="100%" fill="url(#bp-fade)" />
        </mask>
      </defs>
      <g mask="url(#bp-mask)" style={{ color: 'var(--bone)' }}>
        <rect width="100%" height="100%" fill="url(#bp-fine)" />
        <rect width="100%" height="100%" fill="url(#bp-coarse)" />
      </g>
    </svg>
  );
}
