export interface OdometerProps {
  value: number;
  digits?: number;
  className?: string;
}

/** Vertical roll of digits, sliding between values. */
export function Odometer({ value, digits = 3, className = '' }: OdometerProps) {
  const v = String(value).padStart(digits, '0');
  return (
    <span className={`odo ${className}`} style={{ display: 'inline-flex' }}>
      {v.split('').map((d, i) => (
        <span
          key={i}
          className="odo-col"
          style={{
            display: 'inline-block',
            height: '1em',
            overflow: 'hidden',
            lineHeight: 1,
            width: '0.6em',
            textAlign: 'center',
          }}
        >
          <span
            style={{
              display: 'block',
              transform: `translateY(${-Number(d) * 1}em)`,
              transition: 'transform 600ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            {Array.from({ length: 10 }).map((_, n) => (
              <span key={n} style={{ display: 'block', height: '1em' }}>
                {n}
              </span>
            ))}
          </span>
        </span>
      ))}
    </span>
  );
}
