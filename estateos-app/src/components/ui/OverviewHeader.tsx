import { ChevronDown } from 'lucide-react';

/** Page header used on admin / finance overviews: title, subtitle, period picker. */
export function OverviewHeader({ title, subtitle, period }: { title: string; subtitle: string; period: string }) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div>
        <h2 className="text-[19px] font-bold text-ink">{title}</h2>
        <p className="text-[11.5px] text-ink-muted">{subtitle}</p>
      </div>
      <button className="flex items-center gap-6 rounded-lg border border-[#e8e4f4] bg-white px-3 py-1.5 text-[11px] font-medium text-ink">
        {period} <ChevronDown size={13} />
      </button>
    </div>
  );
}
