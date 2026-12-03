import type { ElementType } from 'react';
import { useMemo } from 'react';
import { useReveal } from '../../hooks/useReveal';

export interface CharRevealProps {
  text: string;
  stagger?: number;
  delay?: number;
  className?: string;
  as?: ElementType;
  jitter?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  /** [start, end) char indices to italicize + tint terra */
  accentRange?: [number, number];
}

export function CharReveal({
  text,
  stagger = 28,
  delay = 0,
  className = '',
  as: As = 'span',
  jitter = 0,
  direction = 'up',
  accentRange,
}: CharRevealProps) {
  const [ref, shown] = useReveal({ threshold: 0.25 });
  const jitterOffsets = useMemo(
    () =>
      Array.from(text).map((_, i) => {
        if (!jitter) return 0;
        const n = Math.sin((i + 1) * 12.9898 + text.length * 78.233) * 43758.5453;
        return Math.floor((n - Math.floor(n)) * jitter);
      }),
    [jitter, text],
  );
  const chars = Array.from(text);
  const initialT =
    direction === 'up'
      ? 'translateY(110%)'
      : direction === 'down'
        ? 'translateY(-110%)'
        : direction === 'left'
          ? 'translateX(110%)'
          : 'translateX(-110%)';
  return (
    <As ref={ref} className={`charreveal ${className}`} style={{ display: 'inline-block' }}>
      {chars.map((c, i) => {
        if (c === ' ') return <span key={i} className="ws">&nbsp;</span>;
        const d = delay + i * stagger + jitterOffsets[i];
        const accent = accentRange && i >= accentRange[0] && i < accentRange[1];
        return (
          <span
            key={i}
            style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom' }}
          >
            <span
              style={{
                display: 'inline-block',
                transform: shown ? 'none' : initialT,
                transition: `transform 900ms cubic-bezier(0.22,1,0.36,1) ${d}ms`,
                willChange: 'transform',
                fontStyle: accent ? 'italic' : undefined,
                color: accent ? 'var(--terracotta)' : undefined,
              }}
            >
              {c}
            </span>
          </span>
        );
      })}
    </As>
  );
}
