import { useState } from 'react';
import { Button, Card, CardTitle, PageHeader } from '@/components/ui';
import { api } from '@/data/api';
import { formatNaira } from '@/lib/format';
import { cn } from '@/lib/cn';
import { Page } from './shared';

const days = Array.from({ length: 31 }, (_, i) => i + 1);
const booked = new Set([17, 18, 19, 24, 25]);

export function FacilityBooking() {
  const facilities = api.facilities();
  const bookings = api.bookings();
  const [fac, setFac] = useState(facilities[0]!.id);
  const [day, setDay] = useState(16);

  return (
    <Page>
      <PageHeader title="Facility Booking" subtitle="Reserve hall, court and other facilities" />
      <div className="grid gap-4 @4xl:grid-cols-[1.4fr_1fr]">
        <Card className="p-4">
          <div className="mb-3 flex flex-wrap gap-2">
            {facilities.map((f) => (
              <button
                key={f.id}
                onClick={() => setFac(f.id)}
                className={cn('rounded-full px-3 py-1 text-[12px] font-semibold', fac === f.id ? 'bg-brand-600 text-white' : 'bg-brand-50 text-brand-700')}
              >
                {f.name}
              </button>
            ))}
          </div>
          <CardTitle>January 2025</CardTitle>
          <div className="grid grid-cols-7 gap-1.5 text-center text-[11px]">
            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
              <span key={i} className="font-semibold text-ink-muted">{d}</span>
            ))}
            {[null, null].map((_, i) => <span key={`x${i}`} />)}
            {days.map((d) => (
              <button
                key={d}
                onClick={() => setDay(d)}
                className={cn(
                  'aspect-square rounded-lg text-[12px] font-medium',
                  d === day ? 'bg-brand-600 text-white' : booked.has(d) ? 'bg-rose-50 text-rose-500' : 'hover:bg-brand-50 text-ink',
                )}
              >
                {d}
              </button>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between">
            <p className="text-[12px] text-ink-muted">
              {facilities.find((f) => f.id === fac)!.name} · Jan {day} · {formatNaira(facilities.find((f) => f.id === fac)!.pricePerHour)}/hr
            </p>
            <Button size="sm" disabled={booked.has(day)}>{booked.has(day) ? 'Unavailable' : 'Book slot'}</Button>
          </div>
        </Card>
        <Card className="p-4">
          <CardTitle>Upcoming bookings</CardTitle>
          <ul className="space-y-2">
            {bookings.map((b) => {
              const f = facilities.find((x) => x.id === b.facilityId)!;
              return (
                <li key={b.id} className="flex items-center gap-3 rounded-xl border border-[#efecf8] p-3">
                  <span className="h-9 w-1.5 rounded-full" style={{ background: f.color }} />
                  <div className="flex-1">
                    <p className="text-[13px] font-semibold text-ink">{f.name}</p>
                    <p className="text-[11px] text-ink-muted">{b.date} · {b.slot}</p>
                  </div>
                  <span className="text-[11px] text-ink-muted">{b.bookedBy}</span>
                </li>
              );
            })}
          </ul>
        </Card>
      </div>
    </Page>
  );
}
