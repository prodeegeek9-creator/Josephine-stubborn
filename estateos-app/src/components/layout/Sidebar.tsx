import { NavLink } from 'react-router-dom';
import { ChevronDown, ChevronRight, X } from 'lucide-react';
import { Avatar, Logo } from '@/components/ui';
import { navigation } from '@/config/navigation';
import { useEstate, usePreview } from '@/app/context';
import { cn } from '@/lib/cn';
import { api } from '@/data/api';
import type { Role } from '@/types';

const avatarSeed: Record<Role, number> = { resident: 0, security: 1, admin: 2, treasurer: 3 };

export function Sidebar({
  role,
  dark,
  showEstatePicker,
  onClose,
}: {
  role: Role;
  dark?: boolean;
  showEstatePicker?: boolean;
  onClose?: () => void;
}) {
  const { estate, estates, setEstateId } = useEstate();
  const { activePath } = usePreview();
  const user = api.currentUser(role);
  const items = navigation[role];
  const root = items[0]!.to;

  return (
    <aside
      className={cn(
        'flex h-full w-full flex-col px-3 pb-3 pt-4',
        dark ? 'bg-night-900 text-white' : 'border-r border-[#efecf8] bg-white',
      )}
    >
      <div className="mb-4 flex items-center justify-between px-2">
        <Logo size="md" tone={dark ? 'light' : 'dark'} />
        {onClose && (
          <button onClick={onClose} className="rounded-lg p-1 text-ink-muted hover:bg-slate-100" aria-label="Close menu">
            <X size={18} />
          </button>
        )}
      </div>

      {showEstatePicker && (
        <div className="relative mb-4">
          <select
            value={estate.id}
            onChange={(e) => setEstateId(e.target.value)}
            className="h-10 w-full appearance-none rounded-xl border border-[#e8e4f4] bg-white pl-3 pr-8 text-[12.5px] font-semibold text-ink outline-none focus:border-brand-400"
          >
            {estates.map((e) => (
              <option key={e.id} value={e.id}>
                {e.name}
              </option>
            ))}
          </select>
          <ChevronDown size={15} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-ink-soft" />
        </div>
      )}

      <nav className="flex flex-1 flex-col gap-0.5">
        {items.map(({ label, to, icon: Icon }) => {
          const forced = activePath !== undefined;
          return (
            <NavLink
              key={to}
              to={to}
              end={to === root}
              onClick={onClose}
              className={({ isActive }) => {
                const active = forced ? activePath === to : isActive;
                return cn(
                  'flex items-center gap-3 rounded-xl px-3 py-2 text-[12.5px] font-medium transition-colors',
                  active
                    ? 'bg-gradient-to-r from-brand-500 to-brand-600 text-white shadow-[0_6px_14px_rgba(124,58,237,.35)]'
                    : dark
                      ? 'text-white/75 hover:bg-white/5 hover:text-white'
                      : 'text-ink-soft hover:bg-brand-50 hover:text-brand-700',
                );
              }}
            >
              <Icon size={16} strokeWidth={1.9} />
              {label}
            </NavLink>
          );
        })}
      </nav>

      <button
        className={cn(
          'mt-3 flex items-center gap-2.5 rounded-xl p-2.5 text-left',
          dark ? 'bg-white/5 hover:bg-white/10' : 'border border-[#efecf8] hover:bg-slate-50',
        )}
      >
        <Avatar seed={avatarSeed[role]} size={30} />
        <span className="min-w-0 flex-1">
          <span className={cn('block truncate text-[12px] font-semibold', dark ? 'text-white' : 'text-ink')}>{user.shortName}</span>
          <span className={cn('block truncate text-[10.5px]', dark ? 'text-white/55' : 'text-ink-muted')}>{user.roleLabel}</span>
        </span>
        <ChevronRight size={15} className={dark ? 'text-white/50' : 'text-ink-muted'} />
      </button>
    </aside>
  );
}
