import { SCENE, SCENE_CENTERS } from '../../data/scene';
import { themedSrc, useTheme } from '../../hooks/useTheme';

export interface StageBackgroundProps {
  /** Scroll progress through the pinned hero (0..1). */
  progress: number;
}

/** Six per-stage atmospheric photographs crossfading behind the kitchen build sequence.
 *  Each image is visible most strongly at its scene center, fading out toward the
 *  neighboring stages so the page reads as a continuous photographic narrative. */
export function StageBackground({ progress }: StageBackgroundProps) {
  const theme = useTheme();
  const opacityCap = theme === 'light' ? 0.8 : 0.6;

  const opacityFor = (i: number) => {
    const center = SCENE_CENTERS[i];
    const prev = i > 0 ? SCENE_CENTERS[i - 1] : center - 0.12;
    const next = i < SCENE_CENTERS.length - 1 ? SCENE_CENTERS[i + 1] : center + 0.12;
    const half = (next - prev) / 2;
    const dist = Math.abs(progress - center);
    // Smooth falloff — 1 at center, 0 by the time we reach a neighboring center.
    const t = Math.max(0, 1 - dist / half);
    // Smoothstep then cap so the photograph never overpowers the kitchen frame.
    return t * t * (3 - 2 * t) * opacityCap;
  };

  return (
    <div className="stage-bg" aria-hidden="true">
      {SCENE.map((_, i) => (
        <img
          key={i}
          src={themedSrc(`/img/stage-0${i + 1}`, theme, 'webp')}
          alt=""
          loading={i === 0 ? 'eager' : 'lazy'}
          draggable={false}
          style={{ opacity: opacityFor(i) }}
        />
      ))}
      <div className="stage-bg-scrim" />
    </div>
  );
}
