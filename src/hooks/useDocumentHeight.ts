import { useEffect, useState } from 'react';

/** Tracks `document.documentElement.scrollHeight`, updating on resize and content changes. */
export function useDocumentHeight() {
  const [h, setH] = useState<number>(() =>
    typeof document !== 'undefined' ? document.documentElement.scrollHeight : 0,
  );

  useEffect(() => {
    let raf = 0;
    const measure = () => {
      const next = document.documentElement.scrollHeight;
      setH((prev) => (Math.abs(prev - next) > 1 ? next : prev));
      raf = 0;
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };

    measure();
    const ro = new ResizeObserver(schedule);
    ro.observe(document.body);
    window.addEventListener('resize', schedule);
    window.addEventListener('load', schedule);

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', schedule);
      window.removeEventListener('load', schedule);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return h;
}
