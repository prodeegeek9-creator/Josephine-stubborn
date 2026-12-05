import { useState, type FormEvent } from 'react';
import { Plus } from 'lucide-react';
import { Badge, Button, Card, CardTitle, Field, Input, PageHeader, Select } from '@/components/ui';
import { api } from '@/data/api';
import type { MaintenanceTicket, TicketStatus } from '@/types';
import { Page, priorityTone, ticketTone } from './shared';

const columns: { status: TicketStatus; label: string }[] = [
  { status: 'open', label: 'Open' },
  { status: 'in-progress', label: 'In progress' },
  { status: 'resolved', label: 'Resolved' },
];

export function Maintenance() {
  const [tickets, setTickets] = useState<MaintenanceTicket[]>(api.tickets());
  const [showForm, setShowForm] = useState(false);

  const add = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setTickets((t) => [
      {
        id: `MT-${210 + t.length}`,
        title: String(data.get('title')),
        category: String(data.get('category')),
        location: String(data.get('location')),
        reportedBy: 'Tunde A.',
        date: 'Today',
        status: 'open',
        priority: 'medium',
      },
      ...t,
    ]);
    setShowForm(false);
  };

  return (
    <Page>
      <PageHeader
        title="Maintenance"
        subtitle="Report and track estate issues"
        actions={<Button size="sm" onClick={() => setShowForm((s) => !s)}><Plus size={14} /> Report issue</Button>}
      />
      {showForm && (
        <Card className="mb-4 p-4">
          <form onSubmit={add} className="grid gap-3 @2xl:grid-cols-4 @2xl:items-end">
            <Field label="Issue"><Input name="title" required placeholder="e.g. Leaking pipe" /></Field>
            <Field label="Category">
              <Select name="category">{['Electrical', 'Plumbing', 'Roads', 'Water', 'Other'].map((c) => <option key={c}>{c}</option>)}</Select>
            </Field>
            <Field label="Location"><Input name="location" required placeholder="Street / house" /></Field>
            <Button type="submit">Submit</Button>
          </form>
        </Card>
      )}
      <div className="grid gap-3 @3xl:grid-cols-3">
        {columns.map((col) => (
          <Card key={col.status} className="bg-[#fbfaff] p-3">
            <CardTitle action={<Badge tone={ticketTone[col.status]}>{tickets.filter((t) => t.status === col.status).length}</Badge>}>
              {col.label}
            </CardTitle>
            <div className="space-y-2">
              {tickets.filter((t) => t.status === col.status).map((t) => (
                <div key={t.id} className="rounded-xl border border-[#efecf8] bg-white p-3">
                  <div className="flex items-center justify-between">
                    <code className="text-[10.5px] text-ink-muted">{t.id}</code>
                    <Badge tone={priorityTone[t.priority]}>{t.priority}</Badge>
                  </div>
                  <p className="mt-1 text-[13px] font-semibold text-ink">{t.title}</p>
                  <p className="text-[11.5px] text-ink-muted">{t.category} • {t.location}</p>
                  <p className="mt-2 text-[10.5px] text-ink-muted">By {t.reportedBy} · {t.date}</p>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </Page>
  );
}
