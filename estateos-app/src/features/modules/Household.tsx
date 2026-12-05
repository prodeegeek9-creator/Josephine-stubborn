import { UserPlus } from 'lucide-react';
import { Avatar, Badge, Button, Card, PageHeader } from '@/components/ui';
import { api } from '@/data/api';
import { Page } from './shared';

export function Household() {
  return (
    <Page>
      <PageHeader title="My Household" subtitle="Family members and domestic staff with estate access" actions={<Button size="sm"><UserPlus size={14} /> Add member</Button>} />
      <div className="grid gap-3 @2xl:grid-cols-2 @4xl:grid-cols-4">
        {api.household().map((m, i) => (
          <Card key={m.id} className="p-4">
            <Avatar seed={i} size={44} />
            <p className="mt-3 text-[14px] font-bold text-ink">{m.name}</p>
            <p className="text-[12px] text-ink-muted">{m.relation}</p>
            <p className="mt-2 text-[12px] text-ink-soft">{m.phone}</p>
            <Badge tone={m.access === 'full' ? 'green' : 'amber'} className="mt-2">{m.access} access</Badge>
          </Card>
        ))}
      </div>
    </Page>
  );
}
