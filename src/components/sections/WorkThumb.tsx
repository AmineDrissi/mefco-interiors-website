import type { WorkMood } from '../../data/services';

export interface WorkThumbProps {
  src: string;
  mood: WorkMood;
  alt?: string;
  /** Decorative scale — small inline thumb or larger hover preview. */
  size?: 'inline' | 'preview';
  /** Eager-load only the first row. Everything else lazy. */
  eager?: boolean;
}

/** Real project photograph wrapped with a mood-specific tonal grade.
 *  Same component in two sizes — the inline row thumb and the floating hover preview. */
export function WorkThumb({ src, mood, alt = '', size = 'inline', eager = false }: WorkThumbProps) {
  const isPreview = size === 'preview';
  return (
    <span className={`wt wt-${mood} ${isPreview ? 'wt-preview' : 'wt-inline'}`}>
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        draggable={false}
      />
      <span className="wt-grade" aria-hidden="true" />
    </span>
  );
}
