import { useEffect, useState } from 'react';

export interface WordCyclerProps {
  words: string[];
  interval?: number;
  className?: string;
  accent?: boolean;
}

export function WordCycler({ words, interval = 2400, className = '', accent = true }: WordCyclerProps) {
  const [idx, setIdx] = useState(0);
  const [phase, setPhase] = useState<'in' | 'out'>('in');

  useEffect(() => {
    const t = setInterval(() => {
      setPhase('out');
      setTimeout(() => {
        setIdx((i) => (i + 1) % words.length);
        setPhase('in');
      }, 380);
    }, interval);
    return () => clearInterval(t);
  }, [words.length, interval]);

  const w = words[idx];
  return (
    <span
      className={`wordcycler ${className}`}
      style={{
        display: 'inline-block',
        overflow: 'hidden',
        verticalAlign: 'bottom',
        position: 'relative',
      }}
    >
      <span
        style={{
          display: 'inline-block',
          transform: phase === 'in' ? 'translateY(0)' : 'translateY(-110%)',
          opacity: phase === 'in' ? 1 : 0,
          transition: 'transform 420ms cubic-bezier(0.22,1,0.36,1), opacity 300ms ease',
          fontStyle: 'italic',
          color: accent ? 'var(--terracotta)' : undefined,
        }}
      >
        {w}
      </span>
    </span>
  );
}
