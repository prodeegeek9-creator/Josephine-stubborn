import { cn } from '@/lib/cn';

/**
 * Illustrated avatar placeholder (until real profile photos are uploaded).
 * `seed` picks the palette so different people look different.
 */
const palettes = [
  { bg: '#d9cbb8', skin: '#6b4430', hair: '#1b1210', shirt: '#2b2b3a' },
  { bg: '#c9d4e4', skin: '#8a5a3c', hair: '#221713', shirt: '#4b5563' },
  { bg: '#e3d3f5', skin: '#5a3a28', hair: '#120c0a', shirt: '#6d28d9' },
  { bg: '#d6e7d8', skin: '#a26d4a', hair: '#2a1d16', shirt: '#0f766e' },
];

export function Avatar({ seed = 0, size = 32, className }: { seed?: number; size?: number; className?: string }) {
  const p = palettes[seed % palettes.length]!;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      className={cn('shrink-0 rounded-full', className)}
      aria-hidden
    >
      <clipPath id={`av-${seed}`}>
        <circle cx="20" cy="20" r="20" />
      </clipPath>
      <g clipPath={`url(#av-${seed})`}>
        <rect width="40" height="40" fill={p.bg} />
        <path d="M5 42c1-9 7-13 15-13s14 4 15 13z" fill={p.shirt} />
        <rect x="16.5" y="22" width="7" height="8" rx="3" fill={p.skin} />
        <ellipse cx="20" cy="17" rx="7.2" ry="8.2" fill={p.skin} />
        <path d="M12.6 15.5c0-5 3.3-7.8 7.4-7.8s7.4 2.6 7.4 7.6c-1.2-2.4-3.6-3.4-7.4-3.4s-6.2 1-7.4 3.6z" fill={p.hair} />
        <path d="M15 21.5c1.4 2.3 3 3.2 5 3.2s3.6-.9 5-3.2c-.3 3.4-2.2 5.3-5 5.3s-4.7-1.9-5-5.3z" fill={p.hair} opacity=".85" />
      </g>
    </svg>
  );
}
