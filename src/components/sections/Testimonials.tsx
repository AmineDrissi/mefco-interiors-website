import { useEffect, useState } from 'react';
import { TESTIMONIALS } from '../../data/services';
import { CharReveal } from '../motion/CharReveal';
import { HoverScramble } from '../motion/HoverScramble';
import { Reveal } from '../motion/Reveal';
import { WordCycler } from '../motion/WordCycler';

export function Testimonials() {
  const [idx, setIdx] = useState(0);
  const [fading, setFading] = useState(false);

  const go = (delta: number) => {
    setFading(true);
    setTimeout(() => {
      setIdx((i) => (i + delta + TESTIMONIALS.length) % TESTIMONIALS.length);
      setFading(false);
    }, 280);
  };

  useEffect(() => {
    const t = setInterval(() => go(1), 7000);
    return () => clearInterval(t);
  }, []);

  const cur = TESTIMONIALS[idx];

  return (
    <section className="testi">
      <div className="testi-grid">
        <div className="col">
          <Reveal>
            <div className="sec-tag">
              <span className="num">05</span>
              <span>
                <HoverScramble text="Words from clients" onReveal />
              </span>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <h2
              className="display"
              style={{ fontSize: 'clamp(36px, 5vw, 80px)', marginTop: 48, maxWidth: '14ch' }}
            >
              <em>“</em>The{' '}
              <WordCycler
                words={['room', 'space', 'home', 'studio']}
                interval={2400}
                accent={false}
              />
              <br />
              <CharReveal text="arrived, " stagger={30} />
              <em>
                <CharReveal text="finished" stagger={32} delay={400} />
              </em>
              .<em>”</em>
            </h2>
          </Reveal>

          <Reveal delay={300}>
            <p className="body" style={{ marginTop: 36 }}>
              Trust earned across hospitality groups, real-estate holdings, retail and aviation. A
              selection.
            </p>
          </Reveal>
        </div>

        <div className="col" style={{ display: 'grid', alignContent: 'space-between' }}>
          <div className={`testi-card ${fading ? 'fading' : ''}`}>
            <div className="quote-mark">“</div>
            <div className="quote">{cur.quote}</div>
            <div className="who">
              <b>{cur.who}</b>
              <span>{cur.role}</span>
              <span>{cur.org}</span>
            </div>
          </div>
          <div className="testi-controls">
            <span>
              {String(idx + 1).padStart(2, '0')} / {String(TESTIMONIALS.length).padStart(2, '0')}
            </span>
            <div className="testi-dots">
              {TESTIMONIALS.map((_, i) => (
                <span key={i} className={i === idx ? 'on' : ''} />
              ))}
            </div>
            <div style={{ display: 'flex', gap: 12 }}>
              <button onClick={() => go(-1)} aria-label="Previous">
                ←
              </button>
              <button onClick={() => go(1)} aria-label="Next">
                →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
