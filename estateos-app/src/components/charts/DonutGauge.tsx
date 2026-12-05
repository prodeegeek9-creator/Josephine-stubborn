/** Ring gauge with centered value, e.g. "92% Operations". */
export function DonutGauge({
  value,
  label,
  size = 110,
  stroke = 12,
  color = '#22c55e',
}: {
  value: number;
  label: string;
  size?: number;
  stroke?: number;
  color?: string;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative inline-grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#eef0f4" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${(value / 100) * c} ${c}`}
        />
      </svg>
      <div className="absolute text-center">
        <div className="text-[22px] font-bold leading-none text-ink">{value}%</div>
        <div className="mt-1 text-[10px] font-medium text-ink-muted">{label}</div>
      </div>
    </div>
  );
}
