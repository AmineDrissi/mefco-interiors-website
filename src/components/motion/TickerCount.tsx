import { useEffect, useState } from 'react';
import { useReveal } from '../../hooks/useReveal';

export interface TickerCountProps {
  to?: number;
  suffix?: string;
  duration?: number;
  period?: number;
  className?: string;
}

/** Counts up to `to` once in view, then re-counts on a slow loop (like a stock ticker). */
export function TickerCount({
  to = 0,
  suffix = '',
  duration = 1800,
  period = 9000,
  className = '',
}: TickerCountProps) {
  const [ref, shown] = useReveal({ threshold: 0.4 });
  const [v, setV] = useState(0);

  useEffect(() => {
    if (!shown) return;
    let cycle: ReturnType<typeof setTimeout> | number = 0;
    let alive = true;
    const recount = () => {
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const e = 1 - Math.pow(1 - t, 3);
        setV(Math.round(to * e));
        if (t < 1 && alive) requestAnimationFrame(tick);
        else if (alive) {
          cycle = setTimeout(recount, period + Math.random() * 1500);
        }
      };
      requestAnimationFrame(tick);
    };
    recount();
    return () => {
      alive = false;
      clearTimeout(cycle as ReturnType<typeof setTimeout>);
    };
  }, [shown, to, duration, period]);

  return (
    <span ref={ref} className={className}>
      {v}
      {suffix}
    </span>
  );
}
