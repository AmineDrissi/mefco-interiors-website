import type { ElementType } from 'react';
import { useEffect, useState } from 'react';
import { useReveal } from '../../hooks/useReveal';

export interface GlitchTextProps {
  text: string;
  className?: string;
  as?: ElementType;
  frequency?: number;
  glyphs?: string;
}

/** After reveal, occasionally swaps one char to a block glyph and back — CRT vibe. */
export function GlitchText({
  text,
  className = '',
  as: As = 'span',
  frequency = 2200,
  glyphs = '░▒▓█▌▐',
}: GlitchTextProps) {
  const [ref, shown] = useReveal({ threshold: 0.3 });
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    if (!shown) return;
    let timer: ReturnType<typeof setTimeout> | number = 0;
    let alive = true;
    const tick = () => {
      const i = Math.floor(Math.random() * text.length);
      const ch = text[i];
      if (ch === ' ' || ch === ' ') {
        if (alive) timer = setTimeout(tick, frequency * (0.6 + Math.random() * 0.8));
        return;
      }
      const g = glyphs[Math.floor(Math.random() * glyphs.length)];
      const broken = text.slice(0, i) + g + text.slice(i + 1);
      setDisplay(broken);
      setTimeout(() => {
        if (!alive) return;
        setDisplay(text);
        timer = setTimeout(tick, frequency * (0.5 + Math.random() * 0.9));
      }, 110 + Math.random() * 80);
    };
    timer = setTimeout(tick, 600);
    return () => {
      alive = false;
      clearTimeout(timer as ReturnType<typeof setTimeout>);
    };
  }, [shown, text, frequency, glyphs]);

  return (
    <As ref={ref} className={className}>
      {display}
    </As>
  );
}
