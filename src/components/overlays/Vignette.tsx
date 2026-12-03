export function Vignette() {
  return (
    <div
      className="vignette"
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 90,
        background: 'var(--vignette)',
      }}
    />
  );
}
