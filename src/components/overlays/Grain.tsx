const NOISE_URL =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)' opacity='0.85'/></svg>\")";

export interface GrainProps {
  visible?: boolean;
}

export function Grain({ visible = true }: GrainProps) {
  return (
    <div
      className="grain"
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 100,
        opacity: visible ? 'var(--grain-opacity)' : 0,
        mixBlendMode: 'var(--grain-blend)' as React.CSSProperties['mixBlendMode'],
        backgroundImage: NOISE_URL,
        animation: 'grainShift 8s steps(8) infinite',
      }}
    />
  );
}
