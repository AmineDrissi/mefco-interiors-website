import { HoverScramble } from '../motion/HoverScramble';
import { Reveal } from '../motion/Reveal';
import { TickerCount } from '../motion/TickerCount';
import { WaveText } from '../motion/WaveText';

export function Stats() {
  return (
    <section className="stats sec-pad">
      <div className="container">
        <Reveal>
          <div className="sec-tag">
            <span className="num">01</span>
            <span>
              <HoverScramble text="By the numbers" onReveal />
            </span>
            <span>— Trust earned, project by project</span>
          </div>
        </Reveal>

        <div className="stats-grid" style={{ marginTop: 56 }}>
          <Reveal as="div" className="cell" delay={0}>
            <div className="stat-lbl">
              <HoverScramble text="Projects delivered" onReveal />
            </div>
            <div className="stat-num">
              <TickerCount to={500} duration={2000} period={9000} />
              <em>+</em>
            </div>
            <div className="stat-desc">
              From single kitchens to multi-floor hospitality fit-outs across the UAE.
            </div>
          </Reveal>
          <Reveal as="div" className="cell" delay={120}>
            <div className="stat-lbl">
              <HoverScramble text="Years in UAE" onReveal />
            </div>
            <div className="stat-num">
              <TickerCount to={20} duration={1600} period={11000} />
              <em>+</em>
            </div>
            <div className="stat-desc">
              Two decades of contracting expertise, with deep local supplier networks.
            </div>
          </Reveal>
          <Reveal as="div" className="cell" delay={240}>
            <div className="stat-lbl">
              <HoverScramble text="Operating model" onReveal />
            </div>
            <div className="stat-num">
              <WaveText text="In·house" amplitude={3} speed={2600} />
            </div>
            <div className="stat-desc">
              Joinery, MEP, civil, finishing — owned end-to-end. No sub-contracted blame.
            </div>
          </Reveal>
          <Reveal as="div" className="cell" delay={360}>
            <div className="stat-lbl">
              <HoverScramble text="Method" onReveal />
            </div>
            <div className="stat-num">
              <WaveText text="Value·Eng" amplitude={3} speed={2800} stagger={70} />
            </div>
            <div className="stat-desc">
              We re-engineer cost without compromising the design intent. Receipts on request.
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
