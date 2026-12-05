import { Megaphone, Pin } from 'lucide-react';
import { Badge, Card, PageHeader, type Tone } from '@/components/ui';
import { api } from '@/data/api';
import { Page } from './shared';

const tagTone: Record<string, Tone> = { Utility: 'amber', Security: 'red', Event: 'green', General: 'purple' };

export function Announcements() {
  const [pinned, ...rest] = api.announcements();
  return (
    <Page>
      <PageHeader title="Announcements" subtitle="Estate updates and notices" />
      {pinned && (
        <Card className="relative mb-4 overflow-hidden bg-gradient-to-br from-brand-50 to-white p-5">
          <Megaphone size={64} className="absolute -right-2 bottom-1 rotate-[-12deg] text-brand-500/80" strokeWidth={1.4} />
          <Badge tone="purple"><Pin size={10} /> Pinned</Badge>
          <h2 className="mt-2 text-lg font-bold text-ink">{pinned.title}</h2>
          <p className="mt-1 max-w-xl text-[13px] text-ink-soft">{pinned.body}</p>
          <p className="mt-3 text-[11px] text-ink-muted">{pinned.author} · {pinned.date}</p>
        </Card>
      )}
      <div className="grid gap-3 @3xl:grid-cols-3">
        {rest.map((a) => (
          <Card key={a.id} className="p-4">
            <Badge tone={tagTone[a.tag]}>{a.tag}</Badge>
            <h3 className="mt-2 text-[14px] font-bold text-ink">{a.title}</h3>
            <p className="mt-1 text-[12.5px] text-ink-soft">{a.body}</p>
            <p className="mt-3 text-[11px] text-ink-muted">{a.author} · {a.date}</p>
          </Card>
        ))}
      </div>
    </Page>
  );
}
