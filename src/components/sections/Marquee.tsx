const MARQUEE_ITEMS = [
  'Hospitality',
  'Retail',
  'Office Fit-out',
  'Bespoke Kitchens',
  'Joinery',
  'MEP',
  'Civil',
  'Turnkey',
  'Value Engineering',
];

export function Marquee() {
  // Duplicate for seamless loop
  return (
    <section className="marquee-strip">
      <div className="marquee">
        <div className="track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((it, i) => (
            <span key={i} className="item">
              <span>{it}</span>
              <span className="star">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
