import { Bell, Menu, Search } from 'lucide-react';
import { Avatar } from '@/components/ui';

export function Topbar({ title, suffix, onMenu }: { title: string; suffix?: string; onMenu?: () => void }) {
  return (
    <header className="flex items-center gap-3 px-5 pt-4 @3xl:px-6">
      {onMenu && (
        <button onClick={onMenu} className="-ml-1 rounded-lg p-1.5 text-ink-soft hover:bg-slate-100 @3xl/shell:hidden" aria-label="Open menu">
          <Menu size={20} />
        </button>
      )}
      <h1 className="flex-1 truncate text-[17px] font-bold text-ink">
        {title}
        {suffix && <span className="ml-1 font-medium text-ink-soft">{suffix}</span>}
      </h1>
      <label className="hidden h-9 w-56 items-center gap-2 rounded-full border border-[#e8e4f4] bg-white px-3.5 text-ink-muted @2xl:flex">
        <Search size={14} />
        <input placeholder="Search anything..." className="w-full bg-transparent text-[12px] text-ink outline-none placeholder:text-ink-muted" />
      </label>
      <button className="relative rounded-full p-2 text-ink-soft hover:bg-slate-100" aria-label="Notifications">
        <Bell size={18} />
        <span className="absolute right-1 top-1 grid h-3.5 w-3.5 place-items-center rounded-full bg-rose-500 text-[8px] font-bold text-white">1</span>
      </button>
      <Avatar seed={0} size={32} />
    </header>
  );
}
