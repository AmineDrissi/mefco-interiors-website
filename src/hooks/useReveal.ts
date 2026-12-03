import { useEffect, useRef, useState } from 'react';

export interface UseRevealOptions {
  threshold?: number;
  once?: boolean;
  rootMargin?: string;
}

/** IntersectionObserver hook that mirrors whether the element is currently in view. */
export function useReveal<T extends HTMLElement = HTMLElement>(opts: UseRevealOptions = {}) {
  const ref = useRef<T | null>(null);
  const [shown, setShown] = useState(false);
  const { threshold = 0.15, once = false, rootMargin = '0px 0px -10% 0px' } = opts;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setShown(true);
            if (once) io.disconnect();
          } else if (!once) {
            setShown(false);
          }
        });
      },
      { threshold, rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold, once, rootMargin]);

  return [ref, shown] as const;
}
