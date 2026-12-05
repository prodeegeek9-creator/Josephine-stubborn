import { useId } from 'react';
import { cn } from '@/lib/cn';

/**
 * Vector illustration of a modern estate entrance (house, gate pillar with
 * the estate name, trees, lawn). Replace with a real photo per estate later
 * via `Estate.coverImage`.
 */
export function EstateScene({ estateName = 'Greenview Estate', className }: { estateName?: string; className?: string }) {
  const id = useId().replace(/:/g, '');
  const [first, ...rest] = estateName.split(' ');
  return (
    <svg viewBox="0 0 600 280" preserveAspectRatio="xMidYMid slice" className={cn('block h-full w-full', className)} aria-label={estateName}>
      <defs>
        <linearGradient id={`${id}sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#bcd7f5" />
          <stop offset=".6" stopColor="#e8f1fb" />
          <stop offset="1" stopColor="#f5f8fc" />
        </linearGradient>
        <linearGradient id={`${id}glass`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2a3442" />
          <stop offset=".5" stopColor="#47586b" />
          <stop offset="1" stopColor="#1d2530" />
        </linearGradient>
        <linearGradient id={`${id}wood`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8a5a36" />
          <stop offset="1" stopColor="#5e3a20" />
        </linearGradient>
        <linearGradient id={`${id}stone`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#6b6f75" />
          <stop offset="1" stopColor="#4a4e55" />
        </linearGradient>
        <linearGradient id={`${id}lawn`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5f9a3a" />
          <stop offset="1" stopColor="#3d7426" />
        </linearGradient>
        <pattern id={`${id}bricks`} width="14" height="8" patternUnits="userSpaceOnUse">
          <rect width="14" height="8" fill={`url(#${id}stone)`} />
          <path d="M0 4h14M7 0v4M0 8V4M14 8V4" stroke="#3c4046" strokeWidth=".6" />
        </pattern>
      </defs>

      <rect width="600" height="280" fill={`url(#${id}sky)`} />
      <ellipse cx="150" cy="60" rx="70" ry="14" fill="#fff" opacity=".7" />
      <ellipse cx="430" cy="40" rx="90" ry="12" fill="#fff" opacity=".6" />

      {/* background trees */}
      <g fill="#2f5d2a">
        <circle cx="70" cy="150" r="46" />
        <circle cx="30" cy="175" r="40" />
        <circle cx="560" cy="140" r="50" />
        <circle cx="600" cy="170" r="44" />
        <circle cx="505" cy="168" r="34" fill="#3a6d31" />
      </g>
      {/* palm */}
      <g stroke="#4b3a2a" strokeWidth="4" fill="none">
        <path d="M545 250 C548 190 552 140 560 100" />
      </g>
      <g fill="#2e6a2b">
        <path d="M560 100c-30-6-48 6-58 18 18-8 36-10 58-18z" />
        <path d="M560 100c26-12 46-8 58 2-20-2-38 0-58-2z" />
        <path d="M560 100c-10-22-28-30-44-30 16 8 30 18 44 30z" />
        <path d="M560 100c8-24 24-32 40-32-14 8-28 18-40 32z" />
        <path d="M560 100c-4 18-16 30-28 38 6-14 14-26 28-38z" />
      </g>

      {/* house: upper volume */}
      <rect x="250" y="70" width="250" height="16" fill="#f3f3f1" />
      <rect x="262" y="86" width="226" height="64" fill="#e9e8e4" />
      <rect x="276" y="94" width="120" height="50" fill={`url(#${id}glass)`} />
      <path d="M276 94h120v50H276z" fill="none" stroke="#f6f6f4" strokeWidth="2" />
      <path d="M316 94v50M356 94v50" stroke="#f6f6f4" strokeWidth="1.5" />
      <rect x="404" y="92" width="76" height="54" fill={`url(#${id}wood)`} />
      <path d="M408 92v54M414 92v54M420 92v54M426 92v54M432 92v54M438 92v54M444 92v54M450 92v54M456 92v54M462 92v54M468 92v54M474 92v54" stroke="#4a2e18" strokeWidth=".8" opacity=".5" />
      {/* balcony */}
      <rect x="270" y="146" width="132" height="6" fill="#d8d7d2" />
      <path d="M272 140h128" stroke="#cfd8e0" strokeWidth="1.2" opacity=".6" />

      {/* house: lower volume */}
      <rect x="230" y="152" width="290" height="10" fill="#f7f7f5" />
      <rect x="240" y="162" width="270" height="78" fill="#efeeea" />
      <rect x="252" y="172" width="104" height="66" fill={`url(#${id}glass)`} />
      <path d="M287 172v66M321 172v66" stroke="#f6f6f4" strokeWidth="1.6" />
      <rect x="366" y="168" width="48" height="72" fill={`url(#${id}wood)`} />
      <rect x="422" y="172" width="78" height="66" fill={`url(#${id}glass)`} />
      <path d="M448 172v66M474 172v66" stroke="#f6f6f4" strokeWidth="1.6" />
      <rect x="410" y="198" width="3" height="10" rx="1" fill="#d6b77a" />
      {/* warm interior lights */}
      <rect x="258" y="210" width="24" height="26" fill="#f2c879" opacity=".35" />
      <rect x="428" y="206" width="20" height="30" fill="#f2c879" opacity=".3" />

      {/* gate wall + pillar */}
      <rect x="0" y="208" width="600" height="6" fill="#55595f" opacity=".0" />
      <rect x="112" y="128" width="96" height="120" fill={`url(#${id}bricks)`} />
      <rect x="106" y="122" width="108" height="10" fill="#3b3f45" />
      <rect x="126" y="150" width="68" height="40" rx="2" fill="#2f3338" opacity=".55" />
      <text x="160" y="166" textAnchor="middle" fontSize="13" fontWeight="700" fill="#f4f1ea" fontFamily="Georgia, serif">{first}</text>
      <text x="160" y="182" textAnchor="middle" fontSize="11" fontWeight="600" fill="#f4f1ea" fontFamily="Georgia, serif">{rest.join(' ')}</text>
      {/* gate */}
      <rect x="208" y="196" width="40" height="52" fill="#25282d" />
      <path d="M212 200v44M218 200v44M224 200v44M230 200v44M236 200v44M242 200v44" stroke="#3d4148" strokeWidth="1.4" />
      <rect x="0" y="214" width="112" height="34" fill={`url(#${id}bricks)`} opacity=".9" />
      <rect x="0" y="210" width="112" height="5" fill="#3b3f45" />

      {/* hedges & lawn */}
      <rect x="0" y="244" width="600" height="36" fill={`url(#${id}lawn)`} />
      <g fill="#2f6a29">
        <ellipse cx="270" cy="244" rx="40" ry="10" />
        <ellipse cx="350" cy="246" rx="34" ry="9" />
        <ellipse cx="460" cy="244" rx="46" ry="11" />
        <ellipse cx="560" cy="246" rx="44" ry="10" />
        <ellipse cx="40" cy="248" rx="50" ry="10" />
      </g>
      <g fill="#3f8a33">
        <circle cx="236" cy="236" r="9" />
        <circle cx="520" cy="236" r="10" />
        <circle cx="96" cy="238" r="9" />
      </g>
      <path d="M180 280 C220 262 300 256 360 256 L420 280z" fill="#c9c6bd" opacity=".7" />
    </svg>
  );
}
