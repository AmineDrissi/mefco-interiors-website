import { useEffect, useRef, useState } from 'react';
import { WORKS, type WorkItem } from '../../data/services';
import { CharReveal } from '../motion/CharReveal';
import { HoverScramble } from '../motion/HoverScramble';
import { Reveal } from '../motion/Reveal';
import { WorkThumb } from './WorkThumb';

export function Work() {
  const previewRef = useRef<HTMLDivElement | null>(null);
  const [hovered, setHovered] = useState<WorkItem | null>(null);

  useEffect(() => {
    const el = previewRef.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      el.style.left = e.clientX + 'px';
      el.style.top = e.clientY + 'px';
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <section id="work" className="work sec-pad">
      <div className="container">
        <Reveal>
          <div className="sec-tag">
            <span className="num">04</span>
            <span>
              <HoverScramble text="Selected work" onReveal />
            </span>
            <span>— 2022 — 2024</span>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <h2 className="display" style={{ marginTop: 32 }}>
            <CharReveal text="Recent " stagger={30} />
            <em>
              <CharReveal text="rooms" stagger={30} delay={300} />
            </em>
            .
          </h2>
        </Reveal>

        <div className="work-list" style={{ marginTop: 56 }}>
          {WORKS.map((w, i) => (
            <div
              key={i}
              className="work-row"
              onMouseEnter={() => setHovered(w)}
              onMouseLeave={() => setHovered(null)}
            >
              <span className="wr-num">{w.n}</span>
              <WorkThumb
                src={w.image}
                mood={w.mood}
                alt={w.title}
                size="inline"
                eager={i < 2}
              />
              <span className="wr-title">
                <HoverScramble text={w.title} duration={800} />
              </span>
              <span className="wr-cat">{w.cat}</span>
              <span className="wr-year">{w.year}</span>
            </div>
          ))}
        </div>

        <div ref={previewRef} className={`work-preview ${hovered ? 'on' : ''}`}>
          {hovered && (
            <>
              <div className="wp-thumb">
                <WorkThumb
                  src={hovered.image}
                  mood={hovered.mood}
                  alt={hovered.title}
                  size="preview"
                  eager
                />
              </div>
              <div className="wp-meta">
                <div className="wp-meta-top">
                  <span className="wp-cat">{hovered.cat}</span>
                  <span>{hovered.year}</span>
                </div>
                <div>
                  <div className="wp-meta-title">{hovered.title}</div>
                  <div className="wp-meta-caption">{hovered.caption}</div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
