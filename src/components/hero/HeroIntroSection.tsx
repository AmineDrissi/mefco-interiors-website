import { CharReveal } from '../motion/CharReveal';
import { HoverScramble } from '../motion/HoverScramble';
import { Reveal } from '../motion/Reveal';
import { WordCycler } from '../motion/WordCycler';
import { themedSrc, useTheme } from '../../hooks/useTheme';

export function HeroIntroSection() {
  const theme = useTheme();

  return (
    <section id="top" className="hero-intro-section">
      {/* Atmospheric photograph backdrop — a dark cinematic interior moment
       *  setting the brand tone before the build sequence begins. */}
      <div className="hero-intro-bg" aria-hidden="true">
        <img
          src={themedSrc('/img/hero', theme, 'webp')}
          alt=""
          loading="eager"
          fetchPriority="high"
          draggable={false}
        />
        <div className="hero-intro-bg-scrim" />
        <div className="hero-intro-bg-glow" />
      </div>
      <div className="hero-intro-inner">
        <div className="hero-intro-eyebrow">
          <span className="dot" />
          <HoverScramble text="MEFCO · Interior Design & Build" onReveal />
        </div>
        <h1 className="hero-intro-big">
          <CharReveal text="Spaces, built" stagger={22} delay={150} />
          <br />
          <CharReveal text="from " stagger={22} delay={500} />
          <em>
            <CharReveal text="nothing." stagger={24} delay={700} />
          </em>
        </h1>
        <div className="hero-intro-sub">
          <Reveal delay={1200}>
            Turnkey interior design &amp; build studio in Dubai &amp; Abu Dhabi.
            <br />
            Hospitality, retail, office &amp; bespoke{' '}
            <WordCycler words={['kitchens', 'joinery', 'rooms', 'lobbies']} interval={2600} /> —
            delivered in-house.
          </Reveal>
        </div>
      </div>
      <div className="hero-intro-hint">
        <span>
          <HoverScramble text="Scroll to build" onReveal duration={900} />
        </span>
        <span className="line" />
      </div>
    </section>
  );
}
