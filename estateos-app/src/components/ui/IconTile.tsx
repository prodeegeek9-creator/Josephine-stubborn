import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/cn';
import type { Tone } from './Badge';

const tones: Record<Tone, string> = {
  purple: 'bg-brand-50 text-brand-600',
  green: 'bg-emerald-50 text-emerald-500',
  amber: 'bg-amber-50 text-amber-500',
  red: 'bg-rose-50 text-rose-500',
  blue: 'bg-sky-50 text-sky-500',
  gray: 'bg-slate-100 text-slate-500',
};

export function IconTile({
  icon: Icon,
  tone = 'purple',
  size = 'md',
  className,
}: {
  icon: LucideIcon;
  tone?: Tone;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}) {
  const box = { sm: 'h-7 w-7 rounded-lg', md: 'h-9 w-9 rounded-xl', lg: 'h-11 w-11 rounded-xl' }[size];
  const ic = { sm: 14, md: 17, lg: 20 }[size];
  return (
    <span className={cn('inline-grid shrink-0 place-items-center', box, tones[tone], className)}>
      <Icon size={ic} strokeWidth={2} />
    </span>
  );
}
