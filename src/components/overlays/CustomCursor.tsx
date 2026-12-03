import { useEffect, useRef } from 'react';

const CURSOR_BASE = {
  position: 'fixed',
  top: 0,
  left: 0,
  pointerEvents: 'none',
  zIndex: 9999,
  mixBlendMode: 'difference',
  transform: 'translate3d(-100px, -100px, 0)',
  willChange: 'transform',
} as const;

export interface CustomCursorProps {
  visible?: boolean;
}

export function CustomCursor({ visible = true }: CustomCursorProps) {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const trailRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!visible) return;
    if (matchMedia('(hover: none), (pointer: coarse)').matches) return;
    const c = dotRef.current;
    const t = trailRef.current;
    if (!c || !t) return;

    let x = 0,
      y = 0,
      tx = 0,
      ty = 0,
      raf = 0;
    const onMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      c.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };
    const loop = () => {
      tx += (x - tx) * 0.14;
      ty += (y - ty) * 0.14;
      t.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    const onOver = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest('a, button, .mag, [data-hov]');
      if (el) {
        c.classList.add('hov');
        t.classList.add('hov');
      }
    };
    const onOut = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest('a, button, .mag, [data-hov]');
      if (el) {
        c.classList.remove('hov');
        t.classList.remove('hov');
      }
    };

    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseover', onOver);
    document.addEventListener('mouseout', onOut);
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseout', onOut);
      cancelAnimationFrame(raf);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <>
      <div
        ref={trailRef}
        className="cursor-trail"
        aria-hidden="true"
        style={{
          ...CURSOR_BASE,
          width: 36,
          height: 36,
          borderRadius: '50%',
          border: '1px solid var(--bone-2)',
          marginLeft: -18,
          marginTop: -18,
          opacity: 0.45,
        }}
      />
      <div
        ref={dotRef}
        className="cursor"
        aria-hidden="true"
        style={{
          ...CURSOR_BASE,
          width: 8,
          height: 8,
          borderRadius: '50%',
          background: 'var(--bone)',
          transition: 'width 280ms ease, height 280ms ease, opacity 220ms ease',
          marginLeft: -4,
          marginTop: -4,
        }}
      />
      <style>{`
        .cursor.hov { width: 56px; height: 56px; margin-left: -28px; margin-top: -28px; opacity: 0.9; }
        .cursor-trail.hov { opacity: 0; }
        @media (hover: none), (pointer: coarse) { .cursor, .cursor-trail { display: none; } }
      `}</style>
    </>
  );
}
