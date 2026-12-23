import { LANGS } from '../data/languages.js';

const C = 150; // center
const R = 96; // outer radius

function point(i, frac) {
  const angle = (-90 + i * 72) * (Math.PI / 180);
  return [C + Math.cos(angle) * R * frac, C + Math.sin(angle) * R * frac];
}
const ring = (frac) => LANGS.map((_, i) => point(i, frac).join(',')).join(' ');

// The five-point star. All score props are {w,t,a,g,p} out of 100.
//   values - the main, filled shape
//   second - a second person's shape, drawn as a solid outline (the "Us" chart)
//   ghost  - a faint dashed outline for comparison
//   labels - numbers to print at the points (defaults to values)
//   max    - score at the outer ring (pass it when values are animating)
export default function Radar({ values, second, ghost, labels, max }) {
  const all = [...Object.values(values), ...(second ? Object.values(second) : []), ...(ghost ? Object.values(ghost) : [])];
  const top = max || Math.max(70, ...all);
  const frac = (v) => Math.max(0.03, Math.min(1, v / top));
  const shape = (v) => LANGS.map((l, i) => point(i, frac(v[l.id])).join(',')).join(' ');
  const nums = labels || values;
  return (
    <svg className="radar" viewBox="0 0 300 290" role="img"
      aria-label={LANGS.map((l) => `${l.full} ${Math.round(nums[l.id])}`).join(', ')}>
      {[1, 0.66, 0.33].map((f) => <polygon key={f} points={ring(f)} className="radar-ring" />)}
      {LANGS.map((l, i) => {
        const [x, y] = point(i, 1);
        return <line key={l.id} x1={C} y1={C} x2={x} y2={y} className="radar-ring" />;
      })}
      {ghost && <polygon points={shape(ghost)} className="radar-ghost" />}
      <polygon points={shape(values)} className="radar-shape" />
      {second && <polygon points={shape(second)} className="radar-second" />}
      {LANGS.map((l, i) => {
        const [x, y] = point(i, frac(values[l.id]));
        return <circle key={l.id} cx={x} cy={y} r="5" fill={l.color} />;
      })}
      {LANGS.map((l, i) => {
        const [x, y] = point(i, 1.27);
        return (
          <text key={l.id} x={x} y={y} textAnchor="middle" className="radar-label">
            <tspan x={x} fill={l.color}>{l.name}</tspan>
            <tspan x={x} dy="17" className="radar-num">{Math.round(nums[l.id])}</tspan>
          </text>
        );
      })}
    </svg>
  );
}
