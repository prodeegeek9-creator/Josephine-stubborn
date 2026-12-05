import { useState } from 'react';
import { Card, CardTitle, PageHeader } from '@/components/ui';
import { api } from '@/data/api';
import { formatNaira } from '@/lib/format';
import { cn } from '@/lib/cn';
import { Page } from './shared';

const pollOptions = [
  { id: 'a', label: 'Install solar streetlights', votes: 42 },
  { id: 'b', label: 'Resurface Close B', votes: 31 },
  { id: 'c', label: 'Upgrade the gym', votes: 18 },
];

export function Community() {
  const items = api.marketplace();
  const [vote, setVote] = useState<string | null>(null);
  const total = pollOptions.reduce((s, o) => s + o.votes, 0) + (vote ? 1 : 0);

  return (
    <Page>
      <PageHeader title="Community" subtitle="Marketplace, lost & found, polls" />
      <div className="grid gap-4 @4xl:grid-cols-[2fr_1fr]">
        <Card className="p-4">
          <CardTitle>Marketplace</CardTitle>
          <div className="grid grid-cols-2 gap-3 @2xl:grid-cols-4">
            {items.map((m) => (
              <div key={m.id} className="overflow-hidden rounded-xl border border-[#efecf8]">
                <div className={cn('h-24 bg-gradient-to-br', m.tone)} />
                <div className="p-2.5">
                  <p className="truncate text-[12.5px] font-semibold text-ink">{m.title}</p>
                  <p className="text-[11px] text-ink-muted">{m.seller}</p>
                  <p className="mt-1 text-[12px] font-bold text-brand-700">{m.price ? formatNaira(m.price) : 'Lost & found'}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
        <Card className="p-4">
          <CardTitle>Poll · Next estate project</CardTitle>
          <div className="space-y-2">
            {pollOptions.map((o) => {
              const votes = o.votes + (vote === o.id ? 1 : 0);
              const pct = Math.round((votes / total) * 100);
              return (
                <button
                  key={o.id}
                  onClick={() => setVote(o.id)}
                  className={cn('relative w-full overflow-hidden rounded-lg border px-3 py-2 text-left text-[12.5px]', vote === o.id ? 'border-brand-400' : 'border-[#efecf8]')}
                >
                  <span className="absolute inset-y-0 left-0 bg-brand-50" style={{ width: `${pct}%` }} />
                  <span className="relative flex justify-between font-medium text-ink">
                    {o.label}
                    <span className="text-ink-muted">{pct}%</span>
                  </span>
                </button>
              );
            })}
          </div>
          <p className="mt-2 text-[11px] text-ink-muted">{total} votes</p>
        </Card>
      </div>
    </Page>
  );
}
