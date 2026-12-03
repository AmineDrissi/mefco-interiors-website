import { FloorPlanGhost } from '../ambient/FloorPlanGhost';
import { CharReveal } from '../motion/CharReveal';
import { HoverScramble } from '../motion/HoverScramble';
import { Magnetic } from '../motion/Magnetic';
import { Reveal } from '../motion/Reveal';
import { WordCycler } from '../motion/WordCycler';
import { themedSrc, useTheme } from '../../hooks/useTheme';

export function Studio() {
  const theme = useTheme();

  return (
    <section id="studio" className="studio sec-pad">
      <div className="container">
        <Reveal>
          <div className="sec-tag">
            <span className="num">06</span>
            <span>
              <HoverScramble text="The studio" onReveal />
            </span>
            <span>— Dubai · since 2003</span>
          </div>
        </Reveal>

        <div className="studio-grid" style={{ marginTop: 56 }}>
          <Reveal delay={120}>
            <div className="fp-frame">
              <FloorPlanGhost />
              <div className="fp-caption fp-caption-tl">
                Plan · Three-bed apartment · Dubai Marina
              </div>
              <div className="fp-caption fp-caption-tr">Scale 1:100</div>

              {/* Atelier inset — architectural callout box on the blueprint
               *  showing a real glimpse of the MEFCO design studio at work. */}
              <figure className="fp-inset">
                <img
                  src={themedSrc('/img/studio-atelier', theme, 'webp')}
                  alt="MEFCO design studio atelier"
                  loading="lazy"
                  draggable={false}
                />
                <figcaption className="fp-inset-meta">
                  <span>Atelier · Al Quoz</span>
                  <span>Dubai · 2024</span>
                </figcaption>
              </figure>
            </div>
          </Reveal>

          <Reveal as="div" className="copy" delay={200}>
            <div className="eyebrow">
              <span className="dot" />
              <HoverScramble text="EST. 2003" onReveal />
            </div>
            <h2 className="display" style={{ marginTop: 18 }}>
              <CharReveal text="An " stagger={30} />
              <em>
                <WordCycler
                  words={['independent', 'owner-led', 'in-house', 'unafraid']}
                  interval={2800}
                />
              </em>
              <br />
              <CharReveal text="design house." stagger={28} delay={300} />
            </h2>
            <p>
              MEFCO Interiors is a Dubai-based design &amp; build studio with two decades of UAE
              experience. We are independent, owner-led, and structured around one ambition: deliver
              interiors that work — for the brief, the budget, the brand.
            </p>
            <p>
              We do not sub-contract the hard parts. Joinery, MEP, civil and finishing are owned
              in-house, which means tighter tolerances, honest schedules, and a single point of
              accountability — from the first sketch to the last screw.
            </p>
            <p>
              We serve hospitality groups, real-estate developers, retail brands, corporate offices
              and private clients building the homes they actually want to live in.
            </p>
            <div style={{ marginTop: 36, display: 'flex', gap: 16, flexWrap: 'wrap' }}>
              <Magnetic strength={0.18}>
                <a href="#contact" className="btn">
                  <span className="lbl">Start a project</span>
                  <span className="arrow">↗</span>
                </a>
              </Magnetic>
              <Magnetic strength={0.18}>
                <a href="#work" className="btn">
                  <span className="lbl">Selected work</span>
                  <span className="arrow">→</span>
                </a>
              </Magnetic>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
