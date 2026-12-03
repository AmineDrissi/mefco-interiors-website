import { PROCESS_STEPS } from '../../data/services';
import { CharReveal } from '../motion/CharReveal';
import { HoverScramble } from '../motion/HoverScramble';
import { Reveal } from '../motion/Reveal';
import { WordCycler } from '../motion/WordCycler';

export function Process() {
  return (
    <section id="process" className="process sec-pad">
      <div className="container">
        <Reveal>
          <div className="sec-tag">
            <span className="num">03</span>
            <span>
              <HoverScramble text="How we work" onReveal />
            </span>
            <span>— Three movements, one signature</span>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <h2 className="display" style={{ marginTop: 32 }}>
            <CharReveal text="Turnkey, " stagger={26} />
            <em>
              <CharReveal text="without" stagger={28} delay={300} />
            </em>
            <CharReveal text=" the" stagger={26} delay={500} />
            <br />
            <WordCycler
              words={['handoffs.', 'turnover.', 'theatre.', 'excuses.', 'fuss.']}
              interval={2600}
            />
          </h2>
        </Reveal>

        <Reveal delay={300}>
          <p className="lede" style={{ marginTop: 28 }}>
            One contract. One team. One number to call. Most studios sub out the messy parts —
            we keep them under one roof, which is how we keep deadlines.
          </p>
        </Reveal>

        <div className="process-track">
          {PROCESS_STEPS.map((s, i) => (
            <Reveal as="div" key={i} className="proc-step" delay={i * 200}>
              <div className="num">
                <em>{s.n}</em>
              </div>
              <h3>
                <HoverScramble text={s.title} onReveal duration={900} />
              </h3>
              <p>{s.desc}</p>
              <div className="micro">
                {s.micro.map(([k, v], j) => (
                  <div key={j}>
                    <span>
                      <HoverScramble text={k} onReveal duration={650} />
                    </span>
                    <b>{v}</b>
                  </div>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
