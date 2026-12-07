import { useMemo } from 'react';
import kinds from '../../data/blogKinds.json';

const W = 400;
const H = 240;
const COLORS = { psychology: '#CE93D8', 'risk-management': '#00C853', statistics: '#4FC3F7', improvement: '#FFB300', discipline: '#FFB300', 'app-reviews': '#4FC3F7' };

const seeded = (text) => {
  let a = 2166136261;
  for (let i = 0; i < text.length; i += 1) a = Math.imul(a ^ text.charCodeAt(i), 16777619);
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};
const toPath = (pts) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join('');

// An equity curve that dips toward, but never crosses, its stop line.
const Risk = ({ r, c }) => {
  let y = 0;
  const raw = Array.from({ length: 34 }, () => { y += r() - 0.52; return y; });
  const lo = Math.min(...raw);
  const span = Math.max(...raw) - lo || 1;
  const pts = raw.map((v, i) => [i * (W / 33), 42 + ((v - lo) / span) * 138]);
  const d = toPath(pts);
  return (
    <>
      <path d={`${d}L${W} ${H}L0 ${H}Z`} fill={c} opacity="0.12" />
      <path className="cv-draw" pathLength="1" d={d} fill="none" stroke={c} strokeWidth="2.5" strokeLinejoin="round" />
      <line x1="0" x2={W} y1="198" y2="198" stroke="#FF5252" strokeWidth="1.5" strokeDasharray="6 7" opacity="0.85" />
    </>
  );
};

// A month of days, tinted by mood.
const Mind = ({ r, c }) => {
  const cells = [];
  for (let row = 0; row < 5; row += 1) {
    for (let col = 0; col < 7; col += 1) {
      const hot = r() > 0.87;
      cells.push(<rect key={`${row}${col}`} className="cv-pop" style={{ '--i': row + col }} x={47 + col * 44} y={14 + row * 43} width="37" height="36" rx="8" fill={hot ? '#FF5252' : c} opacity={hot ? 0.85 : 0.08 + r() ** 2 * 0.75} />);
    }
  }
  return cells;
};

// Calm on one side, agitated on the other.
const Pulse = ({ r, c }) => {
  const calm = r() > 0.5;
  return Array.from({ length: 7 }, (_, k) => {
    const f = 0.05 + r() * 0.05;
    const ph = r() * 6;
    const pts = Array.from({ length: 101 }, (__, i) => {
      const t = calm ? i / 100 : 1 - i / 100;
      return [i * 4, 120 + (k - 3) * 10 * (1 - t) + Math.sin(i * f * (1 + t * 3) + ph) * (8 + 74 * t ** 2.2)];
    });
    return <path key={k} className="cv-draw" pathLength="1" d={toPath(pts)} fill="none" stroke={k === 3 ? '#FF5252' : c} strokeWidth={k === 3 ? 3 : 1.8} opacity={k === 3 ? 0.95 : 0.25 + k * 0.08} />;
  });
};

// One steady point inside widening rings.
const Rings = ({ r, c }) => {
  const x = 120 + r() * 160;
  return Array.from({ length: 8 }, (_, k) => {
    const arc = `${(0.45 + r() * 0.45).toFixed(2)} 1`;
    return <circle key={k} className="cv-pop" pathLength="1" cx={x} cy="120" r={14 + k * 24} fill={k ? 'none' : c} stroke={k === 5 ? '#FF5252' : c} strokeWidth={k === 5 ? 4 : 2.5} strokeDasharray={k ? arc : undefined} strokeLinecap="round" opacity={1 - k * 0.1} style={{ '--i': k * 1.5, rotate: `${Math.round(r() * 360)}deg` }} />;
  });
};

const MINDS = [Mind, Pulse, Rings];

const Stats = ({ r, c }) => {
  const mid = 8 + r() * 6;
  return Array.from({ length: 22 }, (_, i) => {
    const h = 16 + 160 * Math.exp(-((i - mid) ** 2) / 26) * (0.72 + r() * 0.4);
    return <rect key={i} className="cv-grow" style={{ '--i': i / 2 }} x={18 + i * 16.8} y={H - 22 - h} width="11" height={h} rx="3" fill={c} opacity={Math.abs(i - mid) < 1 ? 1 : 0.34} />;
  });
};

const Climb = ({ r, c }) => {
  let y = 196;
  const pts = [];
  for (let i = 0; i < 10; i += 1) {
    pts.push([i * 44, y]);
    y -= r() > 0.24 ? 12 + r() * 16 : -8;
    pts.push([i * 44, y]);
  }
  pts.push([W, y]);
  const d = toPath(pts);
  return (
    <>
      <path d={`${d}L${W} ${H}L0 ${H}Z`} fill={c} opacity="0.1" />
      <path className="cv-draw" pathLength="1" d={d} fill="none" stroke={c} strokeWidth="2.5" strokeLinejoin="round" />
    </>
  );
};

const Checks = ({ r, c }) => Array.from({ length: 4 }, (_, i) => {
  const y = 34 + i * 48;
  return (
    <g key={i}>
      <rect x="66" y={y} width="28" height="28" rx="8" fill={c} opacity="0.22" />
      <path className="cv-draw" pathLength="1" d={`M${73} ${y + 14}l5 6 10-12`} fill="none" stroke={c} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="112" y={y + 9} width={110 + r() * 110} height="10" rx="5" fill="#fff" opacity="0.14" />
    </g>
  );
});

const ART = { psychology: Mind, 'risk-management': Risk, statistics: Stats, improvement: Climb, discipline: Checks, 'app-reviews': Stats };

// One drawing per article: the category picks the kind, the slug picks the shape.
const Cover = ({ slug, className = '' }) => {
  const kind = kinds[slug] || 'statistics';
  const color = COLORS[kind];
  const art = useMemo(() => {
    const r = seeded(slug);
    const Art = kind === 'psychology' ? MINDS[Math.floor(r() * 3)] : ART[kind];
    return Art({ r, c: color });
  }, [slug, kind, color]);
  return (
    <div className={`cv ${className}`} style={{ '--c': color }} aria-hidden="true">
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice">{art}</svg>
    </div>
  );
};

export default Cover;
