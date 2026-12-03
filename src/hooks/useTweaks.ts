import { useCallback, useState } from 'react';

/** Generic tweaks state hook. Returns `[values, setTweak]` where setTweak accepts
 *  either a (key, value) pair or a partial object. Also bridges to the
 *  Anthropic Edit-Mode host protocol when running inside it (no-ops otherwise). */
export function useTweaks<T extends Record<string, unknown>>(defaults: T) {
  const [values, setValues] = useState<T>(defaults);

  const setTweak = useCallback(
    (
      keyOrEdits: keyof T | Partial<T>,
      val?: T[keyof T],
    ) => {
      const edits =
        typeof keyOrEdits === 'object' && keyOrEdits !== null
          ? (keyOrEdits as Partial<T>)
          : ({ [keyOrEdits as keyof T]: val } as Partial<T>);
      setValues((prev) => ({ ...prev, ...edits }));
      try {
        window.parent.postMessage({ type: '__edit_mode_set_keys', edits }, '*');
      } catch {
        // running outside the host — fine
      }
      window.dispatchEvent(new CustomEvent('tweakchange', { detail: edits }));
    },
    [],
  );

  return [values, setTweak] as const;
}
