import { useEffect } from 'react';
import { Hero } from './components/hero/Hero';
import { Contact } from './components/sections/Contact';
import { FooterBlock } from './components/sections/FooterBlock';
import { Marquee } from './components/sections/Marquee';
import { Process } from './components/sections/Process';
import { Services } from './components/sections/Services';
import { Stats } from './components/sections/Stats';
import { Studio } from './components/sections/Studio';
import { Testimonials } from './components/sections/Testimonials';
import { Work } from './components/sections/Work';
import { CustomCursor } from './components/overlays/CustomCursor';
import { Grain } from './components/overlays/Grain';
import { Loader } from './components/overlays/Loader';
import { ScrollTrail } from './components/overlays/ScrollTrail';
import { Vignette } from './components/overlays/Vignette';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import './components/sections/sections.css';

const SITE_SETTINGS = {
  theme: 'dark',
  accentColor: '#C46640',
  smoothScroll: true,
  showGrain: true,
  showCursor: true,
  showTrail: true,
  trailColor: '#C46640',
  trailWidth: 34,
  trailScale: 1,
} as const;

export function App() {
  const t = SITE_SETTINGS;
  const { accentColor, smoothScroll, theme: defaultTheme } = t;

  useEffect(() => {
    const root = document.documentElement;
    let theme: typeof defaultTheme | 'light' = defaultTheme;
    try {
      const saved = localStorage.getItem('mefco:theme');
      if (saved === 'light' || saved === 'dark') theme = saved;
      else localStorage.setItem('mefco:theme', defaultTheme);
    } catch {
      // ignore
    }

    root.setAttribute('data-theme', theme);
    root.style.setProperty('--terracotta', accentColor);
    window.__mefcoNoLerp = !smoothScroll;
  }, [defaultTheme, accentColor, smoothScroll]);

  useSmoothScroll(smoothScroll);

  return (
    <>
      <Loader />
      <Grain visible={t.showGrain} />
      <Vignette />
      <CustomCursor visible={t.showCursor} />
      <ScrollTrail
        enabled={t.showTrail}
        color={t.trailColor}
        width={t.trailWidth}
        scale={t.trailScale}
      />

      <Hero />
      <Marquee />
      <Stats />
      <Services />
      <Process />
      <Work />
      <Testimonials />
      <Studio />
      <Contact />
      <FooterBlock />
    </>
  );
}
