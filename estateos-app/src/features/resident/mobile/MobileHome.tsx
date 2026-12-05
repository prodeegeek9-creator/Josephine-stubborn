import { Link } from 'react-router-dom';
import { Bell, CalendarDays, ChevronRight, CreditCard, QrCode, Wrench } from 'lucide-react';
import { EstateScene } from '@/components/illustrations/EstateScene';
import { useEstate } from '@/app/context';
import { api } from '@/data/api';
import { cn } from '@/lib/cn';
import { useGreeting } from '../useGreeting';
import { BottomNav } from './BottomNav';

const tiles = [
  { label: 'Invite Visitor', icon: QrCode, to: '/m/visitor-pass' },
  { label: 'Pay Dues', icon: CreditCard, to: '/resident/payments' },
  { label: 'Report Issue', icon: Wrench, to: '/resident/maintenance' },
  { label: 'Book Facility', icon: CalendarDays, to: '/resident/bookings' },
];

export function MobileHome() {
  const { estate } = useEstate();
  const hello = useGreeting();
  const g = api.residentGlance();
  const first = api.currentUser('resident').name.split(' ')[0];

  return (
    <div className="flex h-full flex-col bg-[#f8f7fd]">
      <div className="relative min-h-0 flex-1 overflow-y-auto">
        <div className="relative h-[290px]">
          <div className="absolute inset-0 top-14">
            <EstateScene estateName={estate.name} />
          </div>
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white via-white/90 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#f8f7fd] to-transparent" />
          <div className="relative flex items-start justify-between px-5 pt-3">
            <div>
              <p className="text-[14px] text-ink-soft">{hello},</p>
              <p className="text-[22px] font-bold text-ink">
                {first} <span aria-hidden>👋</span>
              </p>
            </div>
            <button className="grid h-10 w-10 place-items-center rounded-full bg-white shadow-card" aria-label="Notifications">
              <Bell size={19} className="text-ink" />
            </button>
          </div>
        </div>

        <div className="relative -mt-6 grid grid-cols-2 gap-3 px-4">
          {tiles.map((t, i) => (
            <Link
              key={t.label}
              to={t.to}
              className={cn(
                'flex flex-col items-center justify-center gap-2 rounded-2xl py-5 text-[13px] font-semibold',
                i === 0
                  ? 'bg-gradient-to-br from-[#9b6dff] to-brand-700 text-white shadow-glow'
                  : 'border border-[#ece8f7] bg-white text-ink shadow-card',
              )}
            >
              <t.icon size={24} strokeWidth={1.8} className={i === 0 ? 'text-white' : 'text-ink'} />
              {t.label}
            </Link>
          ))}
        </div>

        <Link to="/resident/visitors" className="mx-4 mt-3 flex items-center rounded-2xl border border-[#ece8f7] bg-white px-4 py-3.5 shadow-card">
          <div className="flex-1">
            <p className="text-[14px] font-bold text-ink">Today</p>
            <p className="text-[12px] text-ink-muted">
              {g.expectedVisitors} expected • {g.insideEstate} inside
            </p>
          </div>
          <ChevronRight size={18} className="text-ink-soft" />
        </Link>
        <div className="h-4" />
      </div>
      <BottomNav />
    </div>
  );
}
