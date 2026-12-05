import { useState } from 'react';
import { Card, CardTitle, Field, Input, PageHeader, Toggle } from '@/components/ui';
import { Page } from './shared';

const prefs = [
  { id: 'visitor', label: 'Visitor arrival alerts', hint: 'Notify me when a guest checks in' },
  { id: 'payments', label: 'Payment reminders', hint: 'Remind me 3 days before dues' },
  { id: 'news', label: 'Estate announcements', hint: 'Push + email' },
  { id: 'sms', label: 'SMS fallback', hint: 'When offline' },
];

export function Settings() {
  const [on, setOn] = useState<Record<string, boolean>>({ visitor: true, payments: true, news: true, sms: false });
  return (
    <Page>
      <PageHeader title="Settings" subtitle="Estate, users and access control" />
      <div className="grid gap-4 @3xl:grid-cols-2">
        <Card className="p-4">
          <CardTitle>Profile</CardTitle>
          <div className="grid gap-3">
            <Field label="Full name"><Input defaultValue="Tunde Adebayo" /></Field>
            <Field label="Phone"><Input defaultValue="0803 000 1122" /></Field>
            <Field label="House"><Input defaultValue="House 12, Greenview Estate" disabled /></Field>
          </div>
        </Card>
        <Card className="p-4">
          <CardTitle>Notifications</CardTitle>
          <ul className="divide-y divide-[#f1eff8]">
            {prefs.map((p) => (
              <li key={p.id} className="flex items-center justify-between py-3">
                <div>
                  <p className="text-[13px] font-semibold text-ink">{p.label}</p>
                  <p className="text-[11.5px] text-ink-muted">{p.hint}</p>
                </div>
                <Toggle checked={!!on[p.id]} onChange={(v) => setOn((s) => ({ ...s, [p.id]: v }))} label={p.label} />
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </Page>
  );
}
