import type { CSSProperties } from 'react';
import { HoverScramble } from '../motion/HoverScramble';
import type { SceneStep } from '../../data/scene';

export interface ScenePanelProps {
  sc: SceneStep;
  active: boolean;
}

export function ScenePanel({ sc, active }: ScenePanelProps) {
  const accentSet = new Set([sc.text.accent]);
  return (
    <div className={`scene scene-${sc.text.pos} ${active ? 'in' : ''}`}>
      <div className="kicker">
        <span className="bar" />
        <span>
          <HoverScramble text={sc.text.kicker} onReveal duration={900} />
        </span>
      </div>
      <h2 className="heading">
        {sc.text.heading.map((line, i) => (
          <span key={i} className="h-line">
            <span
              style={{
                ['--d' as string]: `${60 + i * 90}ms`,
                fontStyle: accentSet.has(line) ? 'italic' : 'normal',
                color: accentSet.has(line) ? 'var(--terracotta)' : undefined,
              } as CSSProperties}
            >
              {line}
            </span>
          </span>
        ))}
      </h2>
      <p className="body">{sc.text.body}</p>
    </div>
  );
}
