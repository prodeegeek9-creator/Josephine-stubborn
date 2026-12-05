import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

const iconTones = {
  purple: 'text-brand-600',
  green: 'text-emerald-500',
  red: 'text-rose-500',
  amber: 'text-amber-500',
  blue: 'text-sky-500',
};

export interface StatTileProps {
  icon: LucideIcon;
  value: ReactNode;
  label: string;
  tone?: keyof typeof iconTones;
  layout?: 'inline' | 'stacked';
  className?: string;
  valueClassName?: string;
}

/** Small KPI tile: icon + value on one row, label underneath. */
export function StatTile({ icon: Icon, value, label, tone = 'purple', layout = 'inline', className, valueClassName }: StatTileProps) {
  return (
    <div className={cn('rounded-xl border border-[#efecf8] bg-white px-3 py-2.5', className)}>
      <div className={cn('flex gap-2', layout === 'inline' ? 'items-center' : 'flex-col')}>
        <Icon size={16} className={cn('shrink-0', iconTones[tone])} strokeWidth={2.1} />
        <span className={cn('text-[17px] font-bold leading-none text-ink', valueClassName)}>{value}</span>
      </div>
      <p className="mt-1.5 text-[10.5px] font-medium text-ink-muted">{label}</p>
    </div>
  );
}
