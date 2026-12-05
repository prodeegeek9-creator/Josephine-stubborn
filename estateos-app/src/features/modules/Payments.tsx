import { CreditCard, Download } from 'lucide-react';
import { Badge, Button, Card, DataTable, PageHeader } from '@/components/ui';
import { api } from '@/data/api';
import { formatNaira } from '@/lib/format';
import { Page, payTone } from './shared';

export function Payments() {
  const invoices = api.invoices();
  const due = invoices.filter((i) => i.status !== 'paid').reduce((s, i) => s + i.amount, 0);
  return (
    <Page>
      <PageHeader
        title="Payments & Dues"
        subtitle="Service charges, levies and invoices"
        actions={<Button size="sm" variant="secondary"><Download size={14} /> Statement</Button>}
      />
      <div className="mb-4 grid gap-3 @3xl:grid-cols-3">
        <Card className="bg-gradient-to-br from-brand-500 to-brand-700 p-5 text-white @3xl:col-span-1">
          <p className="text-[12px] text-white/80">Outstanding balance</p>
          <p className="mt-1 text-2xl font-bold">{formatNaira(due)}</p>
          <Button variant="secondary" size="sm" className="mt-4 bg-white text-brand-700 hover:bg-brand-50">
            <CreditCard size={14} /> Pay now
          </Button>
        </Card>
        <Card className="p-5">
          <p className="text-[12px] text-ink-muted">Paid this year</p>
          <p className="mt-1 text-2xl font-bold text-ink">{formatNaira(45_000)}</p>
          <p className="mt-1 text-[12px] text-emerald-600">On track ✓</p>
        </Card>
        <Card className="p-5">
          <p className="text-[12px] text-ink-muted">Next due</p>
          <p className="mt-1 text-2xl font-bold text-ink">Feb 10</p>
          <p className="mt-1 text-[12px] text-ink-muted">Security levy – Q1</p>
        </Card>
      </div>
      <DataTable
        rows={invoices}
        columns={[
          { header: 'Invoice', cell: (i) => <code className="font-mono text-ink">{i.id}</code> },
          { header: 'Description', cell: (i) => <span className="font-semibold text-ink">{i.title}</span> },
          { header: 'Household', cell: (i) => i.household },
          { header: 'Amount', cell: (i) => formatNaira(i.amount) },
          { header: 'Due', cell: (i) => i.due },
          { header: 'Status', cell: (i) => <Badge tone={payTone[i.status]}>{i.status}</Badge> },
        ]}
      />
    </Page>
  );
}
