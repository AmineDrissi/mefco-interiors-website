import { SERVICES } from '../../data/services';
import { CharReveal } from '../motion/CharReveal';
import { HoverScramble } from '../motion/HoverScramble';
import { Reveal } from '../motion/Reveal';
import { WordCycler } from '../motion/WordCycler';

export function Services() {
  return (
    <section id="services" className="services sec-pad">
      <div className="container">
        <div className="services-header">
          <div>
            <Reveal>
              <div className="sec-tag">
                <span className="num">02</span>
                <span>
                  <HoverScramble text="What we do" onReveal />
                </span>
              </div>
            </Reveal>
            <h2 className="display" style={{ marginTop: 32 }}>
              <CharReveal text="Four practices," stagger={28} />
              <br />
              <CharReveal text="one " stagger={28} delay={500} />
              <WordCycler words={['studio.', 'team.', 'voice.', 'discipline.']} interval={2800} />
            </h2>
          </div>
          <Reveal delay={300}>
            <p className="body" style={{ marginLeft: 'auto' }}>
              MEFCO is an interior design &amp; build studio organised around four disciplines —
              hospitality, retail, office and kitchen. Each project is delivered by the same
              in-house team, end-to-end.
            </p>
          </Reveal>
        </div>

        <div className="services-grid">
          {SERVICES.map((s, i) => (
            <Reveal as="div" key={i} className="svc-card" delay={i * 120} kind="fadeup">
              <div className="svc-meta">
                <span>
                  <HoverScramble text="SERVICE" onReveal />
                </span>
                <span className="ix">{s.code}</span>
              </div>
              <div className="svc-title">
                <HoverScramble text={s.title} onReveal duration={900} />{' '}
                <em>
                  <HoverScramble text={s.titleEm} onReveal duration={900} />
                </em>
              </div>
              <div className="svc-materials" aria-label="Material palette">
                <span className="svc-swatch" aria-hidden="true">
                  {s.materials.map((c, j) => (
                    <span key={j} style={{ background: c }} />
                  ))}
                </span>
                <span className="svc-materials-text">{s.materialNames}</span>
              </div>
              <div className="svc-body">{s.desc}</div>
              <a href="#work" className="svc-cta">
                <span>Selected work</span>
                <span className="arrow">→</span>
              </a>
              <div className="glyph" style={{ color: 'var(--bone)' }}>
                {s.glyph}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
