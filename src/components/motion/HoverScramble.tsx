import type { ElementType } from 'react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useReveal } from '../../hooks/useReveal';

export interface HoverScrambleProps {
  text: string;
  className?: string;
  as?: ElementType;
  onReveal?: boolean;
  duration?: number;
}

export function HoverScramble({
  text,
  className = '',
  as: As = 'span',
  onReveal = false,
  duration = 700,
}: HoverScrambleProps) {
  const [display, setDisplay] = useState(text);
  const [ref, shown] = useReveal({ threshold: 0.4 });
  const chars = useMemo(() => 'ABCDEFGHJKLMNPQRSTUVWXYZ234567#@*'.split(''), []);
  const rafRef = useRef(0);
  const startRef = useRef(0);

  const run = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    startRef.current = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - startRef.current) / duration);
      const out = text
        .split('')
        .map((ch, i) => {
          const charT = Math.max(0, Math.min(1, (t - i / text.length / 1.4) * 2.6));
          if (ch === ' ' || ch === ' ' || charT >= 1) return ch;
          return chars[Math.floor(Math.random() * chars.length)];
        })
        .join('');
      setDisplay(out);
      if (t < 1) rafRef.current = requestAnimationFrame(tick);
      else setDisplay(text);
    };
    rafRef.current = requestAnimationFrame(tick);
  }, [text, duration, chars]);

  useEffect(() => {
    if (onReveal && shown) run();
  }, [shown, onReveal, run]);

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  return (
    <As
      ref={ref}
      className={className}
      onMouseEnter={run}
      style={{ display: 'inline-block', whiteSpace: 'pre' }}
    >
      {display}
    </As>
  );
}
