import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search } from 'lucide-react';
import { Badge, Button, DataTable, PageHeader, StatTile } from '@/components/ui';
import { Home, UserCheck, Users, Clock } from 'lucide-react';
import { api } from '@/data/api';
import { cn } from '@/lib/cn';
import type { VisitorStatus } from '@/types';
import { Page, visitorTone } from './shared';

const filters: (VisitorStatus | 'all')[] = ['all', 'expected', 'inside', 'checked-out', 'expired'];

export function VisitorManagement() {
  const all = api.visitors();
  const [filter, setFilter] = useState<(typeof filters)[number]>('all');
  const [q, setQ] = useState('');
  const rows = useMemo(
    () => all.filter((v) => (filter === 'all' || v.status === filter) && v.name.toLowerCase().includes(q.toLowerCase())),
    [all, filter, q],
  );
  const count = (s: VisitorStatus) => all.filter((v) => v.status === s).length;

  return (
    <Page>
      <PageHeader
        title="Visitor Management"
        subtitle="Generate, manage and track visitors"
        actions={
          <Link to="/m/visitor-pass">
            <Button size="sm"><Plus size={14} /> New pass</Button>
          </Link>
        }
      />
      <div className="mb-4 grid grid-cols-2 gap-3 @2xl:grid-cols-4">
        <StatTile icon={Users} value={all.length} label="Total this week" />
        <StatTile icon={UserCheck} value={count('expected')} label="Expected" />
        <StatTile icon={Home} value={count('inside')} label="Inside estate" tone="green" />
        <StatTile icon={Clock} value={count('expired')} label="Expired passes" tone="red" />
      </div>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              'rounded-full px-3 py-1 text-[12px] font-semibold capitalize',
              filter === f ? 'bg-brand-600 text-white' : 'bg-white text-ink-soft ring-1 ring-[#e8e4f4]',
            )}
          >
            {f.replace('-', ' ')}
          </button>
        ))}
        <label className="ml-auto flex h-8 items-center gap-2 rounded-full bg-white px-3 ring-1 ring-[#e8e4f4]">
          <Search size={13} className="text-ink-muted" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search visitor" className="w-32 bg-transparent text-[12px] outline-none" />
        </label>
      </div>
      <DataTable
        rows={rows}
        columns={[
          { header: 'Visitor', cell: (v) => <span className="font-semibold text-ink">{v.name}</span> },
          { header: 'Phone', cell: (v) => v.phone },
          { header: 'Host', cell: (v) => `${v.host} • ${v.house}` },
          { header: 'Purpose', cell: (v) => v.purpose },
          { header: 'Date', cell: (v) => v.date },
          { header: 'Code', cell: (v) => <code className="font-mono text-ink">{v.code}</code> },
          { header: 'Status', cell: (v) => <Badge tone={visitorTone[v.status]}>{v.status.replace('-', ' ')}</Badge> },
        ]}
      />
    </Page>
  );
}
