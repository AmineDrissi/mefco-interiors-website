import { useEffect } from 'react';

declare global {
  interface Window {
    __mefcoNoLerp?: boolean;
  }
}

/** Soft lerped scroll on desktop (wheel + keyboard). No scroll-hijack — native still works. */
export function useSmoothScroll(enabled = true) {
  useEffect(() => {
    if (!enabled) return;
    if (matchMedia('(hover: none), (pointer: coarse)').matches) return;
    if (window.__mefcoNoLerp) return;

    let target = window.scrollY;
    let current = window.scrollY;
    let raf = 0;
    let active = false;
    const easeFactor = 0.09;

    const onWheel = (e: WheelEvent) => {
      target = Math.max(
        0,
        Math.min(document.documentElement.scrollHeight - window.innerHeight, target + e.deltaY),
      );
      e.preventDefault();
      if (!active) {
        active = true;
        raf = requestAnimationFrame(loop);
      }
    };

    const onKey = (e: KeyboardEvent) => {
      const step = window.innerHeight * 0.85;
      if (e.key === 'PageDown' || e.key === ' ') {
        target += step;
        e.preventDefault();
      } else if (e.key === 'PageUp') {
        target -= step;
        e.preventDefault();
      } else if (e.key === 'ArrowDown') {
        target += 80;
      } else if (e.key === 'ArrowUp') {
        target -= 80;
      } else if (e.key === 'Home') {
        target = 0;
      } else if (e.key === 'End') {
        target = document.documentElement.scrollHeight;
      }
      target = Math.max(
        0,
        Math.min(document.documentElement.scrollHeight - window.innerHeight, target),
      );
      if (!active) {
        active = true;
        raf = requestAnimationFrame(loop);
      }
    };

    const syncTarget = () => {
      target = window.scrollY;
      current = window.scrollY;
    };

    const loop = () => {
      current += (target - current) * easeFactor;
      window.scrollTo(0, current);
      if (Math.abs(target - current) > 0.5) {
        raf = requestAnimationFrame(loop);
      } else {
        current = target;
        window.scrollTo(0, current);
        active = false;
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKey);
    window.addEventListener('touchstart', syncTarget, { passive: true });
    window.addEventListener('mousedown', syncTarget);

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('touchstart', syncTarget);
      window.removeEventListener('mousedown', syncTarget);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [enabled]);
}
