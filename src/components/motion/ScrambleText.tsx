import type { ElementType } from 'react';
import { useEffect, useState } from 'react';
import { useReveal } from '../../hooks/useReveal';

export interface ScrambleTextProps {
  text: string;
  duration?: number;
  delay?: number;
  className?: string;
  as?: ElementType;
}

export function ScrambleText({
  text,
  duration = 1200,
  delay = 0,
  className = '',
  as: As = 'span',
}: ScrambleTextProps) {
  const [ref, shown] = useReveal({ threshold: 0.4 });
  const [display, setDisplay] = useState(text);
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ#@$%&*+/░▒▓';

  useEffect(() => {
    if (!shown) return;
    let raf = 0;
    const start = performance.now() + delay;
    const tick = (now: number) => {
      if (now < start) {
        raf = requestAnimationFrame(tick);
        return;
      }
      const t = Math.min(1, (now - start) / duration);
      const out = text
        .split('')
        .map((ch, i) => {
          const charT = Math.max(0, Math.min(1, (t - i / text.length / 1.5) * 3));
          if (ch === ' ') return ' ';
          if (charT >= 1) return ch;
          return chars[Math.floor(Math.random() * chars.length)];
        })
        .join('');
      setDisplay(out);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [shown, text, duration, delay]);

  return (
    <As ref={ref} className={className}>
      {shown ? display : text}
    </As>
  );
}
