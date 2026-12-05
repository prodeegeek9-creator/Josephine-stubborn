import type { ReactNode } from 'react';
import { BatteryFull, Signal, Wifi } from 'lucide-react';
import { cn } from '@/lib/cn';

/** iPhone-style device frame used on the showcase and the /m preview route. */
export function PhoneFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('relative w-[390px] rounded-[54px] bg-[#0d0b14] p-[10px] shadow-panel ring-1 ring-white/20', className)}>
      <div className="relative flex h-[820px] flex-col overflow-hidden rounded-[45px] bg-white">
        <StatusBar />
        <div className="absolute left-1/2 top-2.5 h-[30px] w-[110px] -translate-x-1/2 rounded-full bg-black" />
        <div className="relative min-h-0 flex-1">{children}</div>
      </div>
    </div>
  );
}

export function StatusBar() {
  return (
    <div className="flex h-12 shrink-0 items-center justify-between px-8 pt-1 text-[15px] font-semibold text-ink">
      <span>9:41</span>
      <span className="flex items-center gap-1.5">
        <Signal size={16} strokeWidth={2.6} />
        <Wifi size={16} strokeWidth={2.6} />
        <BatteryFull size={22} strokeWidth={2} />
      </span>
    </div>
  );
}
