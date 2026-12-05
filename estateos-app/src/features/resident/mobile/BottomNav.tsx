import { NavLink } from 'react-router-dom';
import { Home, Plus, UserRound, Users, UsersRound } from 'lucide-react';
import { cn } from '@/lib/cn';

const tabs = [
  { label: 'Home', to: '/m', icon: Home },
  { label: 'Visitors', to: '/m/visitors', icon: Users },
  { label: 'Community', to: '/m/community', icon: UsersRound },
  { label: 'Profile', to: '/m/profile', icon: UserRound },
];

export function BottomNav() {
  const left = tabs.slice(0, 2);
  const right = tabs.slice(2);
  const item = (t: (typeof tabs)[number]) => (
    <NavLink
      key={t.to}
      to={t.to}
      end
      className={({ isActive }) =>
        cn('flex flex-col items-center gap-1 text-[11px] font-medium', isActive ? 'text-brand-600' : 'text-ink-muted')
      }
    >
      <t.icon size={20} strokeWidth={2} />
      {t.label}
    </NavLink>
  );
  return (
    <nav className="grid grid-cols-5 items-end border-t border-[#efecf8] bg-white px-3 pb-6 pt-2">
      {left.map(item)}
      <div className="flex justify-center">
        <NavLink
          to="/m/visitor-pass"
          className="-mt-5 grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-glow"
          aria-label="New visitor pass"
        >
          <Plus size={24} />
        </NavLink>
      </div>
      {right.map(item)}
    </nav>
  );
}
