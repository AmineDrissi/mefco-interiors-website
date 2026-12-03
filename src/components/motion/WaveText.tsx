import type { CSSProperties } from 'react';
import { useReveal } from '../../hooks/useReveal';

export interface WaveTextProps {
  text: string;
  className?: string;
  amplitude?: number;
  speed?: number;
  stagger?: number;
}

export function WaveText({
  text,
  className = '',
  amplitude = 4,
  speed = 2200,
  stagger = 80,
}: WaveTextProps) {
  const [ref, shown] = useReveal({ threshold: 0.3 });
  const chars = Array.from(text);
  return (
    <span
      ref={ref}
      className={`wavetext ${className}`}
      style={{ display: 'inline-block', whiteSpace: 'nowrap' }}
    >
      {chars.map((c, i) => {
        if (c === ' ') return <span key={i}>&nbsp;</span>;
        return (
          <span
            key={i}
            style={{
              display: 'inline-block',
              animation: shown ? `mefco-wave ${speed}ms ease-in-out ${i * stagger}ms infinite` : 'none',
              ['--amp' as string]: `${amplitude}px`,
            } as CSSProperties}
          >
            {c}
          </span>
        );
      })}
    </span>
  );
}
