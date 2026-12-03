import { useEffect, useMemo, useState } from 'react';
import { useDocumentHeight } from '../../hooks/useDocumentHeight';
import { useViewportSize } from '../../hooks/useViewportSize';

export interface ScrollTrailProps {
  color?: string;
  width?: number;
  scale?: number;
  enabled?: boolean;
}

interface Point {
  x: number;
  y: number;
}

interface TrailVisit {
  start: number;
  span: number;
  hold?: number;
  follow?: number;
  from: Point;
  to: Point;
  xAmp: number;
  yAmp: number;
  wave: number;
  phase: number;
  xAmp2?: number;
  yAmp2?: number;
  wave2?: number;
  phase2?: number;
}

interface TrailPath {
  d: string;
  dashLength: number;
  dashOffset: number;
}

const TRAIL_HOLD = 0.82;
const TAIL_FOLLOW = 0.24;
const MIN_DASH = 0.012;
const SAMPLE_COUNT = 96;

const VISITS: TrailVisit[] = [
  {
    start: 0.2,
    span: 2.08,
    hold: 0.84,
    follow: 0.22,
    from: { x: -0.38, y: 1.42 },
    to: { x: 1.34, y: 3.9 },
    xAmp: 0.32,
    yAmp: 0.34,
    wave: 0.86,
    phase: 0.08,
  },
  {
    start: 2.72,
    span: 1.92,
    from: { x: 1.34, y: 3.3 },
    to: { x: -0.36, y: 5.76 },
    xAmp: 0.34,
    yAmp: 0.34,
    wave: 1.02,
    phase: 0.56,
  },
  {
    start: 5,
    span: 1.94,
    hold: 0.78,
    from: { x: -0.34, y: 5.82 },
    to: { x: 1.3, y: 8.16 },
    xAmp: 0.42,
    yAmp: 0.32,
    wave: 0.78,
    phase: 0.2,
  },
  {
    start: 7.35,
    span: 1.88,
    hold: 0.8,
    follow: 0.26,
    from: { x: 1.34, y: 8.42 },
    to: { x: -0.36, y: 10.98 },
    xAmp: 0.34,
    yAmp: 0.36,
    wave: 1.06,
    phase: 0.76,
  },
  {
    start: 9.95,
    span: 1.8,
    hold: 0.78,
    follow: 0.24,
    from: { x: -0.36, y: 10.94 },
    to: { x: 1.34, y: 13.16 },
    xAmp: 0.4,
    yAmp: 0.38,
    wave: 1.14,
    phase: 0.3,
  },
  {
    start: 12.38,
    span: 1.68,
    hold: 0.76,
    follow: 0.28,
    from: { x: 1.34, y: 13.18 },
    to: { x: -0.36, y: 15.32 },
    xAmp: 0.32,
    yAmp: 0.34,
    wave: 0.92,
    phase: 0.66,
  },
];

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function useScrollY(enabled: boolean) {
  const [scrollY, setScrollY] = useState(() =>
    typeof window !== 'undefined' ? window.scrollY : 0,
  );

  useEffect(() => {
    if (!enabled) return;

    let raf = 0;
    const update = () => {
      setScrollY(window.scrollY);
      raf = 0;
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);

    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [enabled]);

  return scrollY;
}

function toPixels(point: Point, viewportWidth: number, viewportHeight: number): Point {
  return {
    x: point.x * viewportWidth,
    y: point.y * viewportHeight,
  };
}

function sampleVisit(visit: TrailVisit) {
  return Array.from({ length: SAMPLE_COUNT }, (_, index) => {
    const t = index / (SAMPLE_COUNT - 1);
    const taper = Math.sin(Math.PI * t) ** 2;
    const wave = Math.PI * 2 * (visit.wave * t + visit.phase);
    const wave2 = Math.PI * 2 * ((visit.wave2 ?? visit.wave * 2) * t + (visit.phase2 ?? 0));

    return {
      x:
        lerp(visit.from.x, visit.to.x, t) +
        taper * visit.xAmp * Math.sin(wave) +
        taper * (visit.xAmp2 ?? 0) * Math.sin(wave2),
      y:
        lerp(visit.from.y, visit.to.y, t) +
        taper * visit.yAmp * Math.cos(wave) +
        taper * (visit.yAmp2 ?? 0) * Math.cos(wave2),
    };
  });
}

function buildSmoothPath(points: Point[], tension = 0.22): string {
  if (points.length < 2) return '';

  let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(0, i - 1)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(points.length - 1, i + 2)];
    const k = tension / 6;
    const c1x = p1.x + (p2.x - p0.x) * k;
    const c1y = p1.y + (p2.y - p0.y) * k;
    const c2x = p2.x - (p3.x - p1.x) * k;
    const c2y = p2.y - (p3.y - p1.y) * k;
    d += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }

  return d;
}

export function ScrollTrail({
  color = 'var(--terracotta)',
  width = 34,
  scale = 1,
  enabled = true,
}: ScrollTrailProps = {}) {
  const { w, h } = useViewportSize();
  const documentHeight = useDocumentHeight();
  const scrollY = useScrollY(enabled);
  const responsiveWidth = w > 0 ? Math.min(width, Math.max(14, w * 0.04)) : width;

  const paths = useMemo<TrailPath[]>(() => {
    if (!enabled || w <= 0 || h <= 0) return [];

    const scrollUnit = scrollY / h;

    return VISITS.map((visit) => {
      const raw = (scrollUnit - visit.start) / visit.span;
      const hold = visit.hold ?? TRAIL_HOLD;
      const follow = visit.follow ?? TAIL_FOLLOW;
      const head = clamp(raw, 0, 1);
      const tail = clamp((raw - hold) / (1 + follow - hold), 0, 1);
      const dashLength = Math.max(0, head - tail);

      if (raw <= 0 || raw >= 1 + follow || dashLength < MIN_DASH) return null;

      return {
        d: buildSmoothPath(sampleVisit(visit).map((point) => toPixels(point, w, h))),
        dashLength,
        dashOffset: -tail,
      };
    }).filter((path): path is TrailPath => Boolean(path?.d));
  }, [enabled, h, scrollY, w]);

  if (!enabled || paths.length === 0) return null;

  return (
    <svg
      aria-hidden="true"
      className="scroll-trail"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: `${Math.max(documentHeight, h)}px`,
        pointerEvents: 'none',
        zIndex: 1,
        opacity: 1,
      }}
    >
      <g
        style={{
          transform: `translate(${((1 - scale) * 50).toFixed(2)}%, ${((1 - scale) * 50).toFixed(2)}%) scale(${scale})`,
          transformOrigin: '50% 50%',
        }}
      >
        {paths.map((path, index) => (
          <path
            key={index}
            d={path.d}
            stroke={color}
            strokeWidth={responsiveWidth}
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeOpacity={1}
            pathLength={1}
            strokeDasharray={`${path.dashLength.toFixed(4)} 1`}
            strokeDashoffset={path.dashOffset.toFixed(4)}
            opacity={1}
          />
        ))}
      </g>
    </svg>
  );
}
