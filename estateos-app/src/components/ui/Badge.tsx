import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

export type Tone = 'green' | 'amber' | 'red' | 'purple' | 'blue' | 'gray';

const tones: Record<Tone, string> = {
  green: 'bg-emerald-50 text-emerald-600 ring-emerald-100',
  amber: 'bg-amber-50 text-amber-600 ring-amber-100',
  red: 'bg-rose-50 text-rose-600 ring-rose-100',
  purple: 'bg-brand-50 text-brand-700 ring-brand-100',
  blue: 'bg-sky-50 text-sky-600 ring-sky-100',
  gray: 'bg-slate-100 text-slate-500 ring-slate-200',
};

export function Badge({ tone = 'gray', children, className }: { tone?: Tone; children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold capitalize ring-1 ring-inset',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
