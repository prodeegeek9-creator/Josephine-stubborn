import { useId } from 'react';
import { useChartWidth } from './useChartWidth';

interface Point { label: string; value: number }

export function BarChart({
  data,
  ticks,
  formatTick = String,
  height = 190,
}: {
  data: Point[];
  ticks: number[];
  formatTick?: (v: number) => string;
  height?: number;
}) {
  const id = useId();
  const [ref, W] = useChartWidth<HTMLDivElement>();
  const H = height;
  const pad = { l: 40, r: 8, t: 10, b: 24 };
  const max = Math.max(...ticks);
  const slot = (W - pad.l - pad.r) / data.length;
  const bw = Math.min(slot * 0.5, 34);
  const y = (v: number) => pad.t + (1 - v / max) * (H - pad.t - pad.b);

  return (
    <div ref={ref} className="w-full">
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} className="block" role="img">
      <defs>
        <linearGradient id={`${id}-bar`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a78bfa" />
          <stop offset="1" stopColor="#7c3aed" />
        </linearGradient>
      </defs>
      {ticks.map((t) => (
        <g key={t}>
          <line x1={pad.l} x2={W - pad.r} y1={y(t)} y2={y(t)} stroke="#eeebf7" strokeDasharray="3 3" />
          <text x={pad.l - 5} y={y(t) + 3} textAnchor="end" fontSize="10.5" fill="#8a86a0">{formatTick(t)}</text>
        </g>
      ))}
      {data.map((d, i) => {
        const cx = pad.l + slot * i + slot / 2;
        const top = y(d.value);
        return (
          <g key={d.label}>
            <rect x={cx - bw / 2} y={top} width={bw} height={H - pad.b - top} rx="4" fill={`url(#${id}-bar)`} />
            <text x={cx} y={H - 5} textAnchor="middle" fontSize="10.5" fill="#8a86a0">{d.label}</text>
          </g>
        );
      })}
    </svg>
    </div>
  );
}
