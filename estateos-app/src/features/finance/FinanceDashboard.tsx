import { Home } from 'lucide-react';
import { Card, CardTitle, OverviewHeader } from '@/components/ui';
import { BarChart } from '@/components/charts/BarChart';
import { DonutGauge } from '@/components/charts/DonutGauge';
import { api } from '@/data/api';
import { formatNaira, formatNairaShort } from '@/lib/format';
import { cn } from '@/lib/cn';
import type { ReactNode } from 'react';

function Kpi({ value, label, className, icon }: { value: ReactNode; label: string; className?: string; icon?: ReactNode }) {
  return (
    <div className="rounded-xl border border-[#efecf8] bg-white px-3 py-2.5 shadow-card">
      <p className={cn('flex items-center gap-1.5 text-[15px] font-bold leading-tight text-ink', className)}>
        {icon}
        {value}
      </p>
      <p className="mt-1 text-[10.5px] text-ink-muted">{label}</p>
    </div>
  );
}

export function FinanceDashboard() {
  const f = api.financeSummary();
  const trend = api.collectionsTrend();
  const pct = Math.round((f.collected / f.totalDue) * 100);

  return (
    <div className="px-5 py-4">
      <OverviewHeader title="Financial Overview" subtitle="Estate collections and charges." period="January 2025" />

      <div className="mt-3.5 grid grid-cols-2 gap-2.5 @xl:grid-cols-4">
        <Kpi value={formatNaira(f.totalDue)} label="Total Due" />
        <Kpi value={formatNaira(f.collected)} label={`Collected (${pct}%)`} />
        <Kpi value={formatNaira(f.outstanding)} label="Outstanding" className="text-rose-500" />
        <Kpi value={f.households} label="Households" icon={<Home size={15} className="text-brand-600" />} />
      </div>

      <div className="mt-3 grid gap-3 @xl:grid-cols-[1.75fr_1fr]">
        <Card className="p-4">
          <CardTitle>Collections Trend</CardTitle>
          <BarChart
            data={trend}
            ticks={[0, 2_500_000, 5_000_000, 7_500_000, 10_000_000]}
            formatTick={(v) => (v === 0 ? '₦0' : formatNairaShort(v))}
          />
        </Card>
        <Card className="flex flex-col p-4">
          <CardTitle>Payment Status</CardTitle>
          <div className="flex flex-1 items-center justify-center">
            <DonutGauge value={pct} label="Collected" />
          </div>
        </Card>
      </div>
    </div>
  );
}
