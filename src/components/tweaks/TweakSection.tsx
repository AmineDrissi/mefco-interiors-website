import type { ReactNode } from 'react';

export interface TweakSectionProps {
  title?: string;
  label?: string;
  children?: ReactNode;
}

export function TweakSection({ title, label, children }: TweakSectionProps) {
  return (
    <>
      <div className="twk-sect">{title ?? label}</div>
      {children}
    </>
  );
}
