import { Banknote, Check, Database, Home, TriangleAlert, UsersRound, Wrench } from 'lucide-react';
import { Button, Card, CardTitle, StatTile } from '@/components/ui';
import { api } from '@/data/api';
import { formatNaira } from '@/lib/format';
import { cn } from '@/lib/cn';
import type { ActivityKind } from '@/types';

export function TodayAtAGlance() {
  const g = api.residentGlance();
  return (
    <Card className="p-4">
      <CardTitle>Today at a Glance</CardTitle>
      <div className="grid grid-cols-2 gap-2.5">
        <StatTile icon={UsersRound} value={g.expectedVisitors} label="Expected Visitors" tone="purple" />
        <StatTile icon={Home} value={g.insideEstate} label="Inside Estate" tone="green" />
        <StatTile icon={TriangleAlert} value={g.incidents} label="Incidents" tone="red" />
        <StatTile icon={Banknote} value={formatNaira(g.outstandingDues)} label="Outstanding Dues" tone="green" />
      </div>
    </Card>
  );
}

const activityIcon: Record<ActivityKind, { icon: typeof Check; cls: string }> = {
  visitor: { icon: Check, cls: 'bg-emerald-50 text-emerald-500' },
  payment: { icon: Check, cls: 'bg-emerald-50 text-emerald-500' },
  maintenance: { icon: Wrench, cls: 'bg-amber-50 text-amber-500' },
  incident: { icon: TriangleAlert, cls: 'bg-rose-50 text-rose-500' },
};

export function RecentActivity() {
  const items = api.residentActivity();
  return (
    <Card className="p-4">
      <CardTitle>Recent Activity</CardTitle>
      <ul className="divide-y divide-[#f1eff8]">
        {items.map((a) => {
          const { icon: Icon, cls } = activityIcon[a.kind];
          return (
            <li key={a.id} className="flex items-center gap-3 py-2.5 first:pt-0 last:pb-0">
              <span className={cn('grid h-7 w-7 shrink-0 place-items-center rounded-full', cls)}>
                <Icon size={14} strokeWidth={2.4} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[12px] font-semibold text-ink">{a.title}</p>
                <p className="truncate text-[10.5px] text-ink-muted">{a.subtitle}</p>
              </div>
              <span className="shrink-0 text-[10.5px] text-ink-muted">{a.time}</span>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}

export function TokenWallet() {
  const { tokens } = api.residentGlance();
  return (
    <Card className="flex flex-col p-4">
      <CardTitle>My Token Wallet</CardTitle>
      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <Database size={30} className="text-brand-600" strokeWidth={1.8} />
        <p className="mt-2 text-[20px] font-bold text-ink">{tokens} tokens</p>
        <p className="text-[11.5px] text-ink-muted">Available</p>
      </div>
      <Button block size="sm" className="mt-3 h-9">
        Buy Tokens
      </Button>
    </Card>
  );
}
