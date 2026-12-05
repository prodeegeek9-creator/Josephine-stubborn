import { CircleAlert, Home, Users, UsersRound } from 'lucide-react';
import { Card, CardTitle, OverviewHeader, StatTile } from '@/components/ui';
import { DonutGauge } from '@/components/charts/DonutGauge';
import { LineChart } from '@/components/charts/LineChart';
import { useEstate } from '@/app/context';
import { api } from '@/data/api';

export function AdminDashboard() {
  const { estate } = useEstate();
  const s = api.adminStats();
  const week = api.weeklyVisitors();

  return (
    <div className="px-5 py-4">
      <OverviewHeader title="Estate Overview" subtitle={estate.name} period="This Month" />

      <div className="mt-3.5 grid grid-cols-2 gap-2.5 @xl:grid-cols-4">
        <StatTile icon={UsersRound} value={s.residents} label="Residents" className="shadow-card" />
        <StatTile icon={Home} value={s.households} label="Households" tone="green" className="shadow-card" />
        <StatTile icon={Users} value={s.visitors} label="Visitors" className="shadow-card" />
        <StatTile icon={CircleAlert} value={s.openIssues} label="Open Issues" tone="red" className="shadow-card" />
      </div>

      <div className="mt-3 grid gap-3 @xl:grid-cols-[1.75fr_1fr]">
        <Card className="p-4">
          <CardTitle>Visitor Activity</CardTitle>
          <LineChart data={week} highlight={4} tooltip={(p) => [p.label, `${p.value} visitors`]} />
        </Card>
        <Card className="flex flex-col p-4">
          <CardTitle>Estate Health</CardTitle>
          <div className="flex flex-1 items-center justify-center">
            <DonutGauge value={s.estateHealth} label="Operations" />
          </div>
        </Card>
      </div>
    </div>
  );
}
