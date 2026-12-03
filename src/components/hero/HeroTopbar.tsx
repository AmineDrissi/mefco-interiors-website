import { useEffect, useState } from 'react';
import { Magnetic } from '../motion/Magnetic';
import { ThemeSwitch } from './ThemeSwitch';

export function HeroTopbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onS = () => setScrolled(window.scrollY > 40);
    onS();
    window.addEventListener('scroll', onS, { passive: true });
    return () => window.removeEventListener('scroll', onS);
  }, []);

  return (
    <header className={`topbar ${scrolled ? 'scrolled' : ''}`}>
      <a href="#top" className="brand">
        <span className="wm">MEFCO</span>
        <span className="wm-sub">Interiors</span>
        <span className="loc">Dubai · Abu Dhabi</span>
      </a>
      <nav className="nav">
        <Magnetic strength={0.25}>
          <a href="#work">Work</a>
        </Magnetic>
        <Magnetic strength={0.25}>
          <a href="#services">Services</a>
        </Magnetic>
        <Magnetic strength={0.25}>
          <a href="#process">Process</a>
        </Magnetic>
        <Magnetic strength={0.25}>
          <a href="#studio">Studio</a>
        </Magnetic>
        <Magnetic strength={0.25}>
          <a href="#contact">Contact</a>
        </Magnetic>
      </nav>
      <div className="topbar-right">
        <ThemeSwitch />
        <Magnetic strength={0.2}>
          <a href="#contact" className="cta" aria-label="Start a project">
            <span className="cta-full">Start a project</span>
            <span className="cta-short" aria-hidden="true">Start</span>
            <span>→</span>
          </a>
        </Magnetic>
      </div>
    </header>
  );
}
