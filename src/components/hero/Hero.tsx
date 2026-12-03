import { useScrollProgress } from '../../hooks/useScrollProgress';
import { useViewportSize } from '../../hooks/useViewportSize';
import { SCENE, SCENE_CENTERS } from '../../data/scene';
import { clamp, ease, lerp } from '../../utils/math';
import { BlueprintGrid } from '../ambient/BlueprintGrid';
import { DimensionLines } from '../ambient/DimensionLines';
import { HeroIntroSection } from './HeroIntroSection';
import { HeroTopbar } from './HeroTopbar';
import { ScenePanel } from './ScenePanel';
import { StageBackground } from './StageBackground';
import './hero.css';

export function Hero() {
  const [ref, prog] = useScrollProgress<HTMLElement>();
  const { w, h } = useViewportSize();

  // Find which two scene centers we're between.
  let i = 0;
  while (i < SCENE_CENTERS.length - 1 && prog > SCENE_CENTERS[i + 1]) i++;
  const a = SCENE_CENTERS[i];
  const b = SCENE_CENTERS[Math.min(SCENE_CENTERS.length - 1, i + 1)];
  let t = b === a ? 0 : (prog - a) / (b - a);
  t = Math.max(0, Math.min(1, t));
  const eased = ease.inOutCubic(t);

  const cur = SCENE[i];
  const nxt = SCENE[Math.min(SCENE.length - 1, i + 1)];

  const kx = lerp(cur.kitchen.x, nxt.kitchen.x, eased);
  const ky = lerp(cur.kitchen.y, nxt.kitchen.y, eased);
  const ks = lerp(cur.kitchen.scale, nxt.kitchen.scale, eased);
  const kr = lerp(cur.kitchen.rotate, nxt.kitchen.rotate, eased);
  const isPhone = w > 0 && w <= 640;
  const isTabletPortrait = w > 640 && w <= 1100 && h > w;
  const scaleT = clamp((ks - 0.74) / (1.02 - 0.74), 0, 1);

  let rx = kx;
  let ry = ky;
  let rs = ks;
  let rr = kr;

  if (isPhone) {
    rx = kx * 0.38;
    ry = 20 + ky * 0.35;
    rs = lerp(0.9, 1.04, scaleT);
    rr = kr * 0.5;
  } else if (isTabletPortrait) {
    rx = kx;
    ry = ky * 0.55;
    rs = ks * 0.86;
    rr = kr * 0.75;
  }

  /** Frame n fades in over the half-cycle leading up to its center. */
  const frameOpacity = (n: number) => {
    if (n === 0) return 1;
    const prev = SCENE_CENTERS[n - 1];
    const here = SCENE_CENTERS[n];
    const startAt = (prev + here) / 2;
    if (prog < startAt) return 0;
    if (prog >= here) return 1;
    return (prog - startAt) / (here - startAt);
  };

  /** Scene n is active around its center. Scene 0 is active from the very start
   *  of the pinned section so visitors never see an empty shell with no caption. */
  const sceneActive = (n: number) => {
    const c = SCENE_CENTERS[n];
    const left = n > 0 ? (SCENE_CENTERS[n - 1] + c) / 2 : -1;
    const right = n < SCENE_CENTERS.length - 1 ? (c + SCENE_CENTERS[n + 1]) / 2 : 2;
    return prog >= left && prog < right;
  };

  const warmOpacity = clamp((prog - 0.35) * 2.2, 0, 1);
  const coolOpacity = clamp(1 - prog * 5, 0, 0.9);

  return (
    <>
      <HeroTopbar />
      <HeroIntroSection />

      <section ref={ref} className="hero" aria-label="Kitchen build sequence">
        <div className="hero-stick">
          <StageBackground progress={prog} />
          <BlueprintGrid progress={prog} opacity={0.14} />

          <div
            className="kit-stage"
            style={{
              transform: `translate3d(${rx.toFixed(2)}vw, ${ry.toFixed(2)}vh, 0) scale(${rs.toFixed(3)}) rotate(${rr.toFixed(2)}deg)`,
            }}
          >
            <div className="kit-wrap">
              <div className="kit-cool" style={{ opacity: coolOpacity }} />
              <div className="kit-glow" style={{ opacity: warmOpacity }} />
              {SCENE.map((_, n) => (
                <img
                  key={n}
                  src={`/frames/${String(n + 1).padStart(2, '0')}.webp`}
                  alt={`Stage ${SCENE[n].code}: ${SCENE[n].label}`}
                  className="kit-frame on"
                  style={{ opacity: frameOpacity(n) }}
                  draggable={false}
                />
              ))}
              <DimensionLines t={prog} stage={prog} />
            </div>
          </div>

          {SCENE.map((sc, n) => (
            <ScenePanel key={n} sc={sc} active={sceneActive(n)} />
          ))}
        </div>
      </section>
    </>
  );
}
