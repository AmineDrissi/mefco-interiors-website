import { useEffect, useState } from 'react';

const FRAMES = [
  '/frames/01.webp',
  '/frames/02.webp',
  '/frames/03.webp',
  '/frames/04.webp',
  '/frames/05.webp',
  '/frames/06.webp',
];

const LABELS = [
  'Pouring foundation',
  'Raising walls',
  'Laying floor',
  'Installing joinery',
  'Wiring fixtures',
  'Finishing details',
];

const LOADER_CSS = `
  .mefco-loader {
    position: fixed; inset: 0; z-index: 10000;
    background: var(--ink);
    display: grid; place-items: center;
    transition: opacity 700ms ease, transform 900ms cubic-bezier(0.7, 0, 0.3, 1);
  }
  .mefco-loader.gone { opacity: 0; transform: translateY(-100%); pointer-events: none; }
  .mefco-loader .l-wrap { text-align: center; }
  .mefco-loader .l-mark {
    font-family: var(--font-display); font-size: clamp(64px, 12vw, 180px);
    line-height: 0.9; color: var(--bone);
    letter-spacing: 0.04em;
  }
  .mefco-loader .l-mark .ital {
    font-style: italic; color: var(--terracotta);
    font-size: 0.72em; letter-spacing: 0; margin-left: 0.05em;
  }
  .mefco-loader .l-meta {
    display: flex; justify-content: space-between; align-items: baseline;
    gap: 32px; margin-top: 36px;
    font-family: var(--font-mono); font-size: 11px;
    letter-spacing: 0.18em; text-transform: uppercase;
    color: var(--ash);
    min-width: min(560px, 90vw);
  }
  .mefco-loader .l-bar {
    margin-top: 12px; height: 1px; background: var(--line);
    overflow: hidden; min-width: min(560px, 90vw);
  }
  .mefco-loader .l-bar > i {
    display: block; height: 100%; width: 0%;
    background: var(--terracotta);
    transition: width 200ms ease;
  }
`;

export function Loader() {
  const [loaded, setLoaded] = useState(0);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    let count = 0;
    let stalled = false;
    const onOne = () => {
      if (stalled) return;
      count += 1;
      setLoaded(count);
      if (count >= FRAMES.length) {
        setTimeout(() => setGone(true), 320);
      }
    };
    FRAMES.forEach((src) => {
      const img = new Image();
      img.onload = onOne;
      img.onerror = onOne;
      img.src = src;
    });
    const bail = setTimeout(() => {
      stalled = true;
      setLoaded(FRAMES.length);
      setTimeout(() => setGone(true), 320);
    }, 6000);
    return () => clearTimeout(bail);
  }, []);

  const pct = Math.round((loaded / FRAMES.length) * 100);
  const label = loaded > 0 ? LABELS[Math.min(loaded - 1, LABELS.length - 1)] : 'Loading kitchen';

  return (
    <>
      <style>{LOADER_CSS}</style>
      <div className={`mefco-loader ${gone ? 'gone' : ''}`}>
        <div className="l-wrap">
          <div className="l-mark">
            MEFCO <span className="ital">Interiors</span>
          </div>
          <div className="l-meta">
            <span>{label}</span>
            <span>{String(pct).padStart(3, '0')} / 100</span>
          </div>
          <div className="l-bar">
            <i style={{ width: `${pct}%` }} />
          </div>
        </div>
      </div>
    </>
  );
}
