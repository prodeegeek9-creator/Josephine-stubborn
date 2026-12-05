import { useState, type ReactNode } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { navigation } from '@/config/navigation';
import { usePreview } from '@/app/context';
import { cn } from '@/lib/cn';
import type { Role } from '@/types';

const titles: Record<Role, string> = {
  resident: 'Resident Dashboard',
  security: 'Gate Dashboard',
  admin: 'Estate Overview',
  treasurer: 'Financial Overview',
};

interface AppShellProps {
  role: Role;
  /** Render inside a fixed-size frame (showcase) instead of the full viewport. */
  embedded?: boolean;
  /** Text after the title, e.g. "(Desktop)" on the showcase. */
  titleSuffix?: string;
  children?: ReactNode;
}

/**
 * Role-aware application chrome: sidebar + (resident) topbar + content.
 * Layout switches on the shell's *container* width (Tailwind container
 * queries), so it behaves the same full-screen and when scaled down.
 */
export function AppShell({ role, embedded, titleSuffix, children }: AppShellProps) {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { activePath } = usePreview();
  const dark = role === 'security';
  const path = activePath ?? pathname;
  const current = navigation[role].find((n) => n.to === path);
  const isHome = !current || current.to === navigation[role][0]!.to;
  const title = isHome ? titles[role] : `${role[0]!.toUpperCase()}${role.slice(1)} Portal`;

  return (
    <div className={cn('@container/shell', embedded ? 'h-full' : 'min-h-screen')}>
      <div
        className={cn(
          'relative flex',
          embedded ? 'h-full overflow-hidden' : 'min-h-screen',
          dark ? 'bg-night-800 text-white' : 'bg-[#f8f7fd]',
        )}
      >
        {/* Desktop sidebar */}
        <div
          className={cn(
            'hidden shrink-0 @3xl/shell:block',
            role === 'resident' ? 'w-[210px]' : 'w-[200px]',
            !embedded && 'sticky top-0 h-screen',
          )}
        >
          <Sidebar role={role} dark={dark} showEstatePicker={role === 'resident'} />
        </div>

        {/* Mobile drawer */}
        {open && (
          <div className="fixed inset-0 z-50 flex @3xl/shell:hidden">
            <div className="absolute inset-0 bg-night-900/50" onClick={() => setOpen(false)} />
            <div className="relative h-full w-[260px] shadow-panel">
              <Sidebar role={role} dark={dark} showEstatePicker={role === 'resident'} onClose={() => setOpen(false)} />
            </div>
          </div>
        )}

        <main className="@container min-w-0 flex-1">
          {role === 'resident' ? (
            <Topbar title={title} suffix={titleSuffix} onMenu={() => setOpen(true)} />
          ) : (
            <MobileMenuButton dark={dark} onClick={() => setOpen(true)} />
          )}
          {children ?? <Outlet />}
        </main>
      </div>
    </div>
  );
}

function MobileMenuButton({ dark, onClick }: { dark: boolean; onClick: () => void }) {
  return (
    <div className="px-5 pt-4 @3xl/shell:hidden">
      <button
        onClick={onClick}
        className={cn('rounded-lg border px-3 py-1.5 text-xs font-semibold', dark ? 'border-white/15 text-white' : 'border-[#e8e4f4] bg-white text-ink')}
      >
        ☰ Menu
      </button>
    </div>
  );
}
