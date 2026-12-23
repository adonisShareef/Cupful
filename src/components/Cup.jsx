import { useId } from 'react';

// A glass that fills. level is 0 to 1. The liquid rises with a CSS transition,
// so changing `level` animates the pour.
export default function Cup({ level = 0, color, size = 56, label, pulse = false }) {
  const id = useId();
  const clamped = Math.max(0, Math.min(1, level));
  const rise = (1 - clamped) * 100;
  return (
    <figure className={`cup${pulse ? ' cup-pulse' : ''}`} style={{ width: size }}>
      <svg viewBox="0 0 100 120" width={size} height={size * 1.2} aria-hidden="true">
        <defs>
          <clipPath id={id}>
            <path d="M16 8 H84 L75 108 Q50 116 25 108 Z" />
          </clipPath>
        </defs>
        <g clipPath={`url(#${id})`}>
          <rect x="0" y="0" width="100" height="120" fill="rgba(37,48,43,0.05)" />
          <g className="cup-liquid" style={{ transform: `translateY(${rise}px)` }}>
            <path className="cup-wave" style={{ fill: color }}
              d="M0 12 Q12.5 4 25 12 T50 12 T75 12 T100 12 T125 12 T150 12 T175 12 T200 12 V130 H0 Z" />
          </g>
        </g>
        <path d="M16 8 H84 L75 108 Q50 116 25 108 Z" fill="none" stroke="rgba(37,48,43,0.7)" strokeWidth="3" strokeLinejoin="round" />
        <path d="M27 18 L32 92" stroke="rgba(255,255,255,0.6)" strokeWidth="3" strokeLinecap="round" />
      </svg>
      {label && <figcaption>{label}</figcaption>}
    </figure>
  );
}
