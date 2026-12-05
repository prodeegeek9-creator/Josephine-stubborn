import { useState } from 'react';
import { ArrowRightLeft, ChevronDown, CircleUserRound, Grid3x3, Home, LogIn, ScanLine, Settings, TriangleAlert, type LucideIcon } from 'lucide-react';
import { Avatar } from '@/components/ui';
import { api } from '@/data/api';
import { usePreview } from '@/app/context';
import { cn } from '@/lib/cn';

function DarkStat({ icon: Icon, value, label, tone }: { icon: LucideIcon; value: number; label: string; tone: string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-night-600/70 px-3 py-2.5">
      <div className="flex items-center gap-2">
        <Icon size={17} className={tone} strokeWidth={2} />
        <span className="text-[19px] font-bold leading-none">{value}</span>
      </div>
      <p className="mt-1.5 text-[10.5px] text-white/60">{label}</p>
    </div>
  );
}

function CarThumb() {
  return (
    <svg viewBox="0 0 60 36" className="h-9 w-14 shrink-0 rounded-md bg-gradient-to-b from-slate-500 to-slate-700" aria-hidden>
      <rect x="0" y="26" width="60" height="10" fill="#3a3f4a" />
      <path d="M8 24c2-6 6-10 14-10h14c6 0 10 4 14 10z" fill="#e5e7eb" />
      <path d="M17 16h11v7H13c1-4 2-6 4-7zM31 16h5c4 0 7 3 9 7H31z" fill="#7aa0c4" />
      <rect x="5" y="22" width="50" height="6" rx="2" fill="#f3f4f6" />
      <circle cx="16" cy="29" r="4" fill="#1f2937" />
      <circle cx="44" cy="29" r="4" fill="#1f2937" />
    </svg>
  );
}

export function GateDashboard() {
  const s = api.gateStats();
  const { preview } = usePreview();
  const events = preview ? api.gateEvents().slice(0, 1) : api.gateEvents();
  const [code, setCode] = useState('');
  const [entering, setEntering] = useState(false);

  return (
    <div className="text-white">
      {/* Gate status bar */}
      <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3">
        <span className="text-[12.5px] font-semibold">Gate – Main Entrance</span>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Online
        </span>
        <span className="flex-1" />
        <Settings size={17} className="text-white/70" />
        <CircleUserRound size={17} className="ml-3 text-white/70" />
      </div>

      <div className="px-5 py-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-[19px] font-bold">Gate Dashboard</h2>
            <p className="text-[11.5px] text-white/60">Live activity at the Main Entrance.</p>
          </div>
          <button className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-night-600 px-3 py-1.5 text-[11px] text-white/85">
            Today, Jan 16 <ChevronDown size={13} />
          </button>
        </div>

        <div className="mt-3.5 grid grid-cols-2 gap-2.5 @lg:grid-cols-4">
          <DarkStat icon={ArrowRightLeft} value={s.checkIns} label="Total Check-ins" tone="text-brand-300" />
          <DarkStat icon={LogIn} value={s.checkOuts} label="Check-outs" tone="text-emerald-400" />
          <DarkStat icon={Home} value={s.inside} label="Inside Estate" tone="text-emerald-400" />
          <DarkStat icon={TriangleAlert} value={s.incidents} label="Incidents" tone="text-rose-400" />
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2.5">
          <button className="flex flex-col items-center justify-center gap-1.5 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 py-5 text-[13px] font-semibold shadow-glow transition hover:brightness-110">
            <ScanLine size={26} strokeWidth={1.8} />
            Scan QR Code
          </button>
          {entering ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setEntering(false);
                setCode('');
              }}
              className="flex flex-col justify-center gap-2 rounded-xl border border-white/10 bg-night-600 p-3"
            >
              <input
                autoFocus
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                placeholder="6-digit code"
                className="rounded-lg bg-night-800 px-3 py-2 text-center text-lg tracking-[.3em] outline-none ring-1 ring-white/10 focus:ring-brand-400"
              />
              <button className="rounded-lg bg-brand-600 py-1.5 text-xs font-semibold">Verify</button>
            </form>
          ) : (
            <button
              onClick={() => setEntering(true)}
              className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-night-600 py-5 text-[13px] font-semibold transition hover:bg-night-500"
            >
              <Grid3x3 size={26} strokeWidth={1.8} />
              Enter Visitor Code
            </button>
          )}
        </div>

        <div className="mt-3 rounded-xl border border-white/10 bg-night-700 p-3">
          <h3 className="mb-2 text-[12.5px] font-semibold">Recent Gate Activity</h3>
          <ul className="divide-y divide-white/5">
            {events.map((ev, i) => (
              <li key={ev.id} className="flex items-center gap-3 py-2 first:pt-0">
                <Avatar seed={i + 1} size={30} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[12px] font-semibold">{ev.visitor}</p>
                  <p className="text-[10.5px] text-white/55">Visitor • {ev.house}</p>
                </div>
                <span
                  className={cn(
                    'rounded-md px-2.5 py-0.5 text-[10.5px] font-semibold capitalize',
                    ev.direction === 'in' ? 'bg-emerald-500/15 text-emerald-400' : 'bg-white/10 text-white/70',
                  )}
                >
                  {ev.direction}
                </span>
                <span className="w-16 text-right text-[10.5px] text-white/70">{ev.time}</span>
                <CarThumb />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
