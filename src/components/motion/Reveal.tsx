import type { CSSProperties, ElementType, ReactNode } from 'react';
import { useReveal } from '../../hooks/useReveal';

export interface RevealProps {
  children: ReactNode;
  delay?: number;
  as?: ElementType;
  className?: string;
  kind?: 'fadeup' | 'reveal' | 'mask-reveal';
  [key: string]: unknown;
}

/** Wraps children with a scroll-triggered fade/clip-up reveal. */
export function Reveal({
  children,
  delay = 0,
  as: As = 'div',
  className = '',
  kind = 'fadeup',
  ...rest
}: RevealProps) {
  const [ref, shown] = useReveal();
  const cls = `${kind} ${shown ? 'in' : ''} ${className}`.trim();
  return (
    <As
      ref={ref}
      className={cls}
      style={{ ['--d' as string]: `${delay}ms` } as CSSProperties}
      {...rest}
    >
      {children}
    </As>
  );
}
