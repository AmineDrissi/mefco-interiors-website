import { CharReveal } from '../motion/CharReveal';
import { HoverScramble } from '../motion/HoverScramble';
import { Magnetic } from '../motion/Magnetic';
import { Reveal } from '../motion/Reveal';
import { WordCycler } from '../motion/WordCycler';

export function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="contact-mega" aria-hidden="true">
        Let&apos;s build.
      </div>
      <div className="container contact-wrap">
        <Reveal>
          <div className="sec-tag">
            <span className="num">07</span>
            <span>
              <HoverScramble text="Start a project" onReveal />
            </span>
          </div>
        </Reveal>

        <h2 className="display" style={{ marginTop: 32 }}>
          <CharReveal text="A space " stagger={26} />
          <em>
            <CharReveal text="begins" stagger={28} delay={300} />
          </em>
          <br />
          <CharReveal text="with a " stagger={26} delay={600} />
          <WordCycler
            words={['conversation.', 'sketch.', 'walk-through.', 'phone call.']}
            interval={2800}
          />
        </h2>

        <Reveal delay={400}>
          <p className="lede" style={{ marginTop: 36 }}>
            Tell us the brief, the budget, the timeline. We&apos;ll come back with a free design
            proposal and a value-engineered cost plan within ten working days.
          </p>
        </Reveal>

        <div className="contact-row">
          <Reveal as="div" delay={0}>
            <div className="lbl">Speak</div>
            <div className="val">
              <a href="tel:+971547530657">+971 54 753 0657</a>
            </div>
          </Reveal>
          <Reveal as="div" delay={120}>
            <div className="lbl">Write</div>
            <div className="val">
              <a href="mailto:info@mefcointeriors.ae">info@mefcointeriors.ae</a>
            </div>
          </Reveal>
          <Reveal as="div" delay={240}>
            <div className="lbl">Visit</div>
            <div className="val">
              47 3b-st, Al Fahadi
              <br />
              Dubai, UAE
            </div>
          </Reveal>
          <Reveal as="div" delay={360}>
            <Magnetic strength={0.2}>
              <a href="mailto:info@mefcointeriors.ae" className="btn solid">
                <span className="lbl">Send a brief</span>
                <span className="arrow">→</span>
              </a>
            </Magnetic>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
