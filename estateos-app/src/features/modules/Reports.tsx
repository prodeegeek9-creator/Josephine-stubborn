import { Download } from 'lucide-react';
import { Button, Card, CardTitle, PageHeader } from '@/components/ui';
import { BarChart } from '@/components/charts/BarChart';
import { DonutGauge } from '@/components/charts/DonutGauge';
import { LineChart } from '@/components/charts/LineChart';
import { api } from '@/data/api';
import { formatNairaShort } from '@/lib/format';
import { Page } from './shared';

export function Reports() {
  return (
    <Page>
      <PageHeader
        title="Reports & Analytics"
        subtitle="Visitor, finance and security insights"
        actions={<Button size="sm" variant="secondary"><Download size={14} /> Export CSV</Button>}
      />
      <div className="grid gap-4 @3xl:grid-cols-3">
        <Card className="p-4">
          <CardTitle>Visitors this week</CardTitle>
          <LineChart data={api.weeklyVisitors()} />
        </Card>
        <Card className="p-4">
          <CardTitle>Collections</CardTitle>
          <BarChart data={api.collectionsTrend()} ticks={[0, 2_500_000, 5_000_000, 7_500_000, 10_000_000]} formatTick={formatNairaShort} />
        </Card>
        <Card className="flex flex-col p-4">
          <CardTitle>Security response</CardTitle>
          <div className="flex flex-1 items-center justify-center">
            <DonutGauge value={97} label="On-time patrols" color="#7c3aed" />
          </div>
        </Card>
      </div>
    </Page>
  );
}
