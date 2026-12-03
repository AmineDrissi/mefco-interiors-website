import { TweakRow } from './TweakRow';

export type TweakSelectOption<V = string | number | boolean> = V | { value: V; label: string };

export interface TweakSelectProps<V> {
  label: string;
  value: V;
  options: TweakSelectOption<V>[];
  onChange: (v: string) => void;
}

export function TweakSelect<V extends string | number | boolean>({
  label,
  value,
  options,
  onChange,
}: TweakSelectProps<V>) {
  return (
    <TweakRow label={label}>
      <select
        className="twk-field"
        value={String(value)}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map((o) => {
          const v = typeof o === 'object' && o !== null ? o.value : o;
          const l = typeof o === 'object' && o !== null ? o.label : o;
          return (
            <option key={String(v)} value={String(v)}>
              {String(l)}
            </option>
          );
        })}
      </select>
    </TweakRow>
  );
}
