import type { CSSProperties, ElementType } from 'react';
import { useMemo } from 'react';
import { useReveal } from '../../hooks/useReveal';

export interface SplitTextProps {
  text: string;
  by?: 'word' | 'char' | 'line';
  stagger?: number;
  delay?: number;
  className?: string;
  as?: ElementType;
  italicWords?: string[];
  terraWords?: string[];
}

export function SplitText({
  text,
  by = 'word',
  stagger = 60,
  delay = 0,
  className = '',
  as: As = 'span',
  italicWords = [],
  terraWords = [],
}: SplitTextProps) {
  const [ref, shown] = useReveal({ threshold: 0.2 });
  const parts = useMemo(() => {
    if (by === 'char') return Array.from(text);
    return text.split(/(\s+)/);
  }, [text, by]);

  return (
    <As ref={ref} className={`splittext ${className}`}>
      {parts.map((p, i) => {
        if (/^\s+$/.test(p)) return <span key={i} className="ws">{p}</span>;
        const trimmed = p.replace(/[.,;:!?'"]/g, '');
        const isItalic = italicWords.includes(trimmed);
        const isTerra = terraWords.includes(trimmed);
        const style = { ['--d' as string]: `${delay + i * stagger}ms` } as CSSProperties;
        const cls = `clip-up ${shown ? 'in' : ''}`;
        return (
          <span key={i} className={cls} style={style}>
            <span
              style={{
                fontStyle: isItalic ? 'italic' : undefined,
                color: isTerra ? 'var(--terracotta)' : undefined,
              }}
            >
              {p}
            </span>
          </span>
        );
      })}
    </As>
  );
}
