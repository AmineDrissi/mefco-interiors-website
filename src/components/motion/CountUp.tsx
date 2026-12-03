import { useEffect, useState } from 'react';
import { useReveal } from '../../hooks/useReveal';

export interface CountUpProps {
  to?: number;
  suffix?: string;
  duration?: number;
  className?: string;
}

/** Counts 0 -> `to` once when the element comes into view. */
export function CountUp({ to = 0, suffix = '', duration = 1800, className = '' }: CountUpProps) {
  const [ref, shown] = useReveal({ threshold: 0.4 });
  const [v, setV] = useState(0);

  useEffect(() => {
    if (!shown) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const e = 1 - Math.pow(1 - t, 3);
      setV(Math.round(to * e));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [shown, to, duration]);

  return (
    <span ref={ref} className={className}>
      {v}
      {suffix}
    </span>
  );
}
