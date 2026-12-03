import { useEffect, useRef, useState } from 'react';
import { TweakRow } from './TweakRow';
import { TweakSelect } from './TweakSelect';

export type TweakRadioOption<V> = V | { value: V; label: string };

export interface TweakRadioProps<V> {
  label: string;
  value: V;
  options: TweakRadioOption<V>[];
  onChange: (v: V) => void;
}

/** Segmented radio. Falls back to a <select> when labels would wrap. */
export function TweakRadio<V extends string | number | boolean>({
  label,
  value,
  options,
  onChange,
}: TweakRadioProps<V>) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [dragging, setDragging] = useState(false);
  const valueRef = useRef(value);

  useEffect(() => {
    valueRef.current = value;
  }, [value]);

  const labelLen = (o: TweakRadioOption<V>) =>
    String(typeof o === 'object' && o !== null ? o.label : o).length;
  const maxLen = options.reduce((m, o) => Math.max(m, labelLen(o)), 0);
  const fitsAsSegments =
    maxLen <= (({ 2: 16, 3: 10 } as Record<number, number>)[options.length] ?? 0);

  if (!fitsAsSegments) {
    const resolve = (s: string): V => {
      const m = options.find(
        (o) => String(typeof o === 'object' && o !== null ? o.value : o) === s,
      );
      if (m === undefined) return s as unknown as V;
      return (typeof m === 'object' && m !== null ? m.value : m) as V;
    };
    return (
      <TweakSelect<V>
        label={label}
        value={value}
        options={options}
        onChange={(s) => onChange(resolve(s))}
      />
    );
  }

  const opts = options.map((o) =>
    typeof o === 'object' && o !== null ? o : { value: o, label: String(o) },
  );
  const idx = Math.max(0, opts.findIndex((o) => o.value === value));
  const n = opts.length;

  const segAt = (clientX: number): V => {
    const r = trackRef.current!.getBoundingClientRect();
    const inner = r.width - 4;
    const i = Math.floor(((clientX - r.left - 2) / inner) * n);
    return opts[Math.max(0, Math.min(n - 1, i))].value;
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setDragging(true);
    const v0 = segAt(e.clientX);
    if (v0 !== valueRef.current) onChange(v0);
    const move = (ev: PointerEvent) => {
      if (!trackRef.current) return;
      const v = segAt(ev.clientX);
      if (v !== valueRef.current) onChange(v);
    };
    const up = () => {
      setDragging(false);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };

  return (
    <TweakRow label={label}>
      <div
        ref={trackRef}
        role="radiogroup"
        onPointerDown={onPointerDown}
        className={dragging ? 'twk-seg dragging' : 'twk-seg'}
      >
        <div
          className="twk-seg-thumb"
          style={{
            left: `calc(2px + ${idx} * (100% - 4px) / ${n})`,
            width: `calc((100% - 4px) / ${n})`,
          }}
        />
        {opts.map((o) => (
          <button
            key={String(o.value)}
            type="button"
            role="radio"
            aria-checked={o.value === value}
          >
            {o.label}
          </button>
        ))}
      </div>
    </TweakRow>
  );
}
