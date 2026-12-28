import { profile } from '../data/profile';

export default function VelocityMarquee() {
  const repeated = [...profile.marqueeItems, ...profile.marqueeItems];

  return (
    <div className="marquee-band" aria-hidden="true">
      <div className="marquee-track">
        {repeated.map((item, idx) => (
          <span key={`${item}-${idx}`} className="marquee-item">
            {item}
            <span className="marquee-sep" />
          </span>
        ))}
      </div>
    </div>
  );
}
