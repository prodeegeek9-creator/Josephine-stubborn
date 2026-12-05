import { useId } from 'react';
import { useChartWidth } from './useChartWidth';

interface Point { label: string; value: number }

/**
 * Smooth area line chart (SVG, no deps). Highlights one point with a tooltip,
 * as on the admin "Visitor Activity" card.
 */
export function LineChart({
  data,
  highlight,
  ticks = [0, 50, 100, 150, 200],
  height = 190,
  tooltip,
}: {
  data: Point[];
  highlight?: number;
  ticks?: number[];
  height?: number;
  tooltip?: (p: Point) => [string, string];
}) {
  const id = useId();
  const [ref, W] = useChartWidth<HTMLDivElement>();
  const H = height;
  const pad = { l: 30, r: 8, t: 14, b: 24 };
  const max = Math.max(...ticks);
  const x = (i: number) => pad.l + (i * (W - pad.l - pad.r)) / (data.length - 1);
  const y = (v: number) => pad.t + (1 - v / max) * (H - pad.t - pad.b);
  const pts = data.map((d, i) => [x(i), y(d.value)] as const);

  // Catmull-Rom → cubic bezier for a smooth curve.
  const path = pts.reduce((acc, [px, py], i) => {
    if (i === 0) return `M${px},${py}`;
    const p0 = pts[i - 2] ?? pts[i - 1]!;
    const p1 = pts[i - 1]!;
    const p3 = pts[i + 1] ?? [px, py];
    const c1 = [p1[0] + (px - p0[0]) / 6, p1[1] + (py - p0[1]) / 6];
    const c2 = [px - (p3[0] - p1[0]) / 6, py - (p3[1] - p1[1]) / 6];
    return `${acc} C${c1[0]},${c1[1]} ${c2[0]},${c2[1]} ${px},${py}`;
  }, '');
  const area = `${path} L${x(data.length - 1)},${H - pad.b} L${x(0)},${H - pad.b} Z`;
  const hp = highlight !== undefined ? pts[highlight] : undefined;
  const tip = highlight !== undefined && tooltip ? tooltip(data[highlight]!) : undefined;

  return (
    <div ref={ref} className="w-full">
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} className="block overflow-visible" role="img">
      <defs>
        <linearGradient id={`${id}-fill`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8b5cf6" stopOpacity=".22" />
          <stop offset="1" stopColor="#8b5cf6" stopOpacity="0" />
        </linearGradient>
      </defs>
      {ticks.map((t) => (
        <g key={t}>
          <line x1={pad.l} x2={W - pad.r} y1={y(t)} y2={y(t)} stroke="#eeebf7" strokeDasharray="3 3" />
          <text x={pad.l - 6} y={y(t) + 3} textAnchor="end" fontSize="10.5" fill="#8a86a0">{t}</text>
        </g>
      ))}
      {data.map((d, i) => (
        <text key={d.label} x={x(i)} y={H - 5} textAnchor="middle" fontSize="10.5" fill="#8a86a0">{d.label}</text>
      ))}
      <path d={area} fill={`url(#${id}-fill)`} />
      <path d={path} fill="none" stroke="#7c3aed" strokeWidth="1.8" strokeLinecap="round" />
      {hp && (
        <>
          <line x1={hp[0]} x2={hp[0]} y1={hp[1]} y2={H - pad.b} stroke="#c4b5fd" strokeDasharray="2 2" />
          <circle cx={hp[0]} cy={hp[1]} r="4" fill="#7c3aed" stroke="#fff" strokeWidth="1.8" />
          {tip && (
            <g transform={`translate(${hp[0] - 36}, ${hp[1] - 42})`}>
              <rect width="72" height="32" rx="6" fill="#fff" stroke="#ece8f7" />
              <text x="36" y="13" textAnchor="middle" fontSize="9.5" fill="#4b4763">{tip[0]}</text>
              <text x="36" y="25" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1c1830">{tip[1]}</text>
            </g>
          )}
        </>
      )}
    </svg>
    </div>
  );
}
