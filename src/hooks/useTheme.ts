import { useEffect, useState } from 'react';

export type Theme = 'dark' | 'light';

/** Tracks the current theme by watching the documentElement `data-theme` attribute.
 *  Returns 'dark' by default if no attribute is set. */
export function useTheme(): Theme {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof document === 'undefined') return 'dark';
    return (document.documentElement.getAttribute('data-theme') as Theme | null) ?? 'dark';
  });

  useEffect(() => {
    const read = () =>
      setTheme(((document.documentElement.getAttribute('data-theme') as Theme | null) ?? 'dark'));
    read();
    const mo = new MutationObserver(read);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => mo.disconnect();
  }, []);

  return theme;
}

/** Helper — returns the right image src for the current theme. Filenames follow the
 *  convention `<base>.jpg` (dark) and `<base>-light.jpg` (light). */
export function themedSrc(base: string, theme: Theme, ext = 'jpg'): string {
  return theme === 'light' ? `${base}-light.${ext}` : `${base}.${ext}`;
}
