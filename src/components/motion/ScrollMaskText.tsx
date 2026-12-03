import { useReveal } from '../../hooks/useReveal';

export interface ScrollMaskTextProps {
  text: string;
  className?: string;
  delay?: number;
}

/** Wipes from left to right as the element enters view. */
export function ScrollMaskText({ text, className = '', delay = 0 }: ScrollMaskTextProps) {
  const [ref, shown] = useReveal({ threshold: 0.2 });
  return (
    <span
      ref={ref}
      className={className}
      style={{
        display: 'inline-block',
        position: 'relative',
        backgroundImage:
          'linear-gradient(90deg, currentColor 50%, rgba(141, 132, 119, 0.25) 50%)',
        backgroundSize: '200% 100%',
        backgroundPosition: shown ? '0% 0' : '100% 0',
        WebkitBackgroundClip: 'text',
        backgroundClip: 'text',
        color: 'transparent',
        transition: `background-position 1500ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
      }}
    >
      {text}
    </span>
  );
}
