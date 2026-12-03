export interface CrossHairsProps {
  active?: boolean;
}

/** Four corner brackets around a framed element. */
export function CrossHairs({ active = true }: CrossHairsProps) {
  return (
    <svg
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        opacity: active ? 1 : 0,
        transition: 'opacity 480ms ease',
        color: 'var(--bone)',
      }}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <line x1="0" y1="0" x2="3" y2="0" stroke="currentColor" strokeOpacity="0.6" strokeWidth="0.2" />
      <line x1="0" y1="0" x2="0" y2="3" stroke="currentColor" strokeOpacity="0.6" strokeWidth="0.2" />
      <line x1="100" y1="0" x2="97" y2="0" stroke="currentColor" strokeOpacity="0.6" strokeWidth="0.2" />
      <line x1="100" y1="0" x2="100" y2="3" stroke="currentColor" strokeOpacity="0.6" strokeWidth="0.2" />
      <line x1="0" y1="100" x2="3" y2="100" stroke="currentColor" strokeOpacity="0.6" strokeWidth="0.2" />
      <line x1="0" y1="100" x2="0" y2="97" stroke="currentColor" strokeOpacity="0.6" strokeWidth="0.2" />
      <line x1="100" y1="100" x2="97" y2="100" stroke="currentColor" strokeOpacity="0.6" strokeWidth="0.2" />
      <line x1="100" y1="100" x2="100" y2="97" stroke="currentColor" strokeOpacity="0.6" strokeWidth="0.2" />
    </svg>
  );
}
