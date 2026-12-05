import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart3,
  Bell,
  Crown,
  CreditCard,
  Database,
  Layers,
  Monitor,
  Shield,
  ShieldCheck,
  UsersRound,
  Wifi,
  Wrench,
  Zap,
  ArrowUpRight,
  type LucideIcon,
} from 'lucide-react';
import { Logo } from '@/components/ui';
import { AppShell } from '@/components/layout/AppShell';
import { PhoneFrame } from '@/components/layout/PhoneFrame';
import { ScaledFrame } from '@/components/layout/ScaledFrame';
import { PreviewProvider } from '@/app/context';
import { ResidentDashboard } from '@/features/resident/ResidentDashboard';
import { MobileHome } from '@/features/resident/mobile/MobileHome';
import { GenerateVisitorPass } from '@/features/resident/mobile/GenerateVisitorPass';
import { GateDashboard } from '@/features/security/GateDashboard';
import { AdminDashboard } from '@/features/admin/AdminDashboard';
import { FinanceDashboard } from '@/features/finance/FinanceDashboard';
import {
  Announcements,
  Community,
  FacilityBooking,
  Maintenance,
  Payments,
  Reports,
  Settings,
  VisitorManagement,
} from '@/features/modules';
import type { Role } from '@/types';

/* ------------------------------------------------------------------ */

const features: { label: string; icon: LucideIcon }[] = [
  { label: 'Visitor & Access Control', icon: Shield },
  { label: 'Payments & Dues', icon: CreditCard },
  { label: 'Maintenance Requests', icon: Wrench },
  { label: 'Announcements', icon: Bell },
  { label: 'Community & Facilities', icon: UsersRound },
  { label: 'Estate Analytics', icon: BarChart3 },
];

const keyPages: { title: string; subtitle: string; to: string; role: Role; el: ReactNode }[] = [
  { title: 'Visitor Management', subtitle: 'Generate, manage and track visitors', to: '/resident/visitors', role: 'resident', el: <VisitorManagement /> },
  { title: 'Payments & Dues', subtitle: 'Service charges, levies and invoices', to: '/resident/payments', role: 'resident', el: <Payments /> },
  { title: 'Maintenance', subtitle: 'Report and track estate issues', to: '/resident/maintenance', role: 'resident', el: <Maintenance /> },
  { title: 'Announcements', subtitle: 'Estate updates and notices', to: '/resident/announcements', role: 'resident', el: <Announcements /> },
  { title: 'Community', subtitle: 'Marketplace, lost & found, polls', to: '/resident/community', role: 'resident', el: <Community /> },
  { title: 'Facility Booking', subtitle: 'Reserve hall, court and other facilities', to: '/resident/bookings', role: 'resident', el: <FacilityBooking /> },
  { title: 'Reports & Analytics', subtitle: 'Visitor, finance and security insights', to: '/admin/reports', role: 'admin', el: <Reports /> },
  { title: 'Settings', subtitle: 'Estate, users and access control', to: '/resident/settings', role: 'resident', el: <Settings /> },
];

const footer: { label: string; icon: LucideIcon }[] = [
  { label: 'Fully Responsive (Web + Mobile)', icon: Monitor },
  { label: 'Real-time Updates', icon: Zap },
  { label: 'Offline Gate Mode', icon: Wifi },
  { label: 'Role-based Access (Resident, Security, Admin, Treasurer)', icon: ShieldCheck },
  { label: 'Modular & Scalable', icon: Layers },
];

/* ------------------------------------------------------------------ */

function Preview({ activePath, children }: { activePath?: string; children: ReactNode }) {
  return <PreviewProvider value={{ preview: true, activePath }}>{children}</PreviewProvider>;
}

function OpenLink({ to, light }: { to: string; light?: boolean }) {
  return (
    <Link
      to={to}
      className={`ml-auto inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
        light ? 'bg-white/10 text-white hover:bg-white/20' : 'bg-white text-brand-700 hover:bg-brand-50'
      }`}
    >
      Open <ArrowUpRight size={12} />
    </Link>
  );
}

function RolePanel({ title, icon: Icon, to, children }: { title: string; icon: LucideIcon; to: string; children: ReactNode }) {
  return (
    <section className="rounded-[20px] bg-[#eee9fc] p-2.5 shadow-panel">
      <header className="flex items-center gap-2.5 px-2 pb-2.5 pt-1.5">
        <Icon size={20} className="text-brand-600" fill="currentColor" fillOpacity={0.15} />
        <h2 className="text-[16px] font-bold text-ink">{title}</h2>
        <OpenLink to={to} />
      </header>
      <div className="overflow-hidden rounded-[14px] shadow-card">{children}</div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

export function ShowcasePage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#150d2c] text-white">
      {/* Backdrop */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-[22%] h-[520px] w-[620px] rounded-full bg-brand-600/40 blur-[120px]" />
        <div className="absolute right-[-10%] top-[-10%] h-[520px] w-[620px] rounded-full bg-brand-700/30 blur-[140px]" />
        <svg className="absolute left-0 top-[300px] w-[420px] opacity-90" viewBox="0 0 420 260" fill="none" aria-hidden>
          <path d="M0 140C80 80 150 170 240 120S380 40 420 70V260H0Z" fill="url(#wave)" />
          <defs>
            <linearGradient id="wave" x1="0" y1="0" x2="1" y2="1">
              <stop stopColor="#8b5cf6" stopOpacity=".55" />
              <stop offset="1" stopColor="#6d28d9" stopOpacity=".2" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="relative mx-auto max-w-[1560px] px-4 pb-0 pt-4 sm:px-6">
        {/* ── Row 1 ───────────────────────────────────── */}
        <div className="grid gap-5 xl:grid-cols-[235fr_835fr_436fr]">
          {/* Hero */}
          <section className="flex flex-col pt-3">
            <Logo size="xl" tone="light" />
            <h1 className="mt-7 text-[26px] font-bold leading-[1.2] tracking-tight">
              A smarter way to{' '}<br className="hidden xl:block" />
              run your estate.
            </h1>
            <p className="mt-3 text-[13.5px] leading-relaxed text-white/75">
              Manage visitors, security, payments, maintenance and community life — all in one place.
            </p>
            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2 xl:grid-cols-1">
              {features.map(({ label, icon: Icon }) => (
                <li key={label} className="flex items-center gap-3 text-[13.5px] text-white/90">
                  <span className="grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-white/10">
                    <Icon size={17} />
                  </span>
                  {label}
                </li>
              ))}
            </ul>
          </section>

          {/* Resident desktop */}
          <section className="overflow-hidden rounded-[22px] bg-white shadow-panel ring-1 ring-white/10">
            <Preview activePath="/resident">
              <ScaledFrame width={1100} height={600}>
                <AppShell role="resident" embedded titleSuffix="(Desktop)">
                  <ResidentDashboard />
                </AppShell>
              </ScaledFrame>
            </Preview>
          </section>

          {/* Mobile */}
          <section>
            <div className="mb-3 flex items-center">
              <h2 className="text-[17px] font-bold">
                Resident Mobile App <span className="font-medium text-white/70">(Responsive)</span>
              </h2>
              <OpenLink to="/m" light />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Preview>
                <ScaledFrame width={390} height={840}>
                  <PhoneFrame>
                    <MobileHome />
                  </PhoneFrame>
                </ScaledFrame>
                <ScaledFrame width={390} height={840}>
                  <PhoneFrame>
                    <GenerateVisitorPass />
                  </PhoneFrame>
                </ScaledFrame>
              </Preview>
            </div>
          </section>
        </div>

        {/* ── Row 2 ───────────────────────────────────── */}
        <div className="mt-4 grid gap-3 lg:grid-cols-3">
          <RolePanel title="Security / Gate Interface" icon={Shield} to="/security">
            <Preview activePath="/security">
              <ScaledFrame width={800} height={420}>
                <AppShell role="security" embedded>
                  <GateDashboard />
                </AppShell>
              </ScaledFrame>
            </Preview>
          </RolePanel>
          <RolePanel title="Estate Admin Dashboard" icon={Crown} to="/admin">
            <Preview activePath="/admin">
              <ScaledFrame width={800} height={420}>
                <AppShell role="admin" embedded>
                  <AdminDashboard />
                </AppShell>
              </ScaledFrame>
            </Preview>
          </RolePanel>
          <RolePanel title="Treasurer / Finance Dashboard" icon={Database} to="/treasurer">
            <Preview activePath="/treasurer">
              <ScaledFrame width={800} height={420}>
                <AppShell role="treasurer" embedded>
                  <FinanceDashboard />
                </AppShell>
              </ScaledFrame>
            </Preview>
          </RolePanel>
        </div>

        {/* ── Row 3: key pages ────────────────────────── */}
        <section className="mt-3 rounded-[20px] bg-[#f6f3ff] p-4 text-ink shadow-panel">
          <h2 className="mb-3 text-[17px] font-bold text-brand-700">All Key Pages / Screens</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 xl:grid-cols-8">
            {keyPages.map((p) => (
              <Link key={p.title} to={p.to} className="group block">
                <div className="overflow-hidden rounded-xl bg-white shadow-card ring-1 ring-[#ebe6fa] transition group-hover:-translate-y-0.5 group-hover:ring-brand-300">
                  <Preview activePath={p.to}>
                    <ScaledFrame width={1280} height={760} interactive={false}>
                      <AppShell role={p.role} embedded>
                        {p.el}
                      </AppShell>
                    </ScaledFrame>
                  </Preview>
                </div>
                <p className="mt-2 text-[14px] font-bold text-ink">{p.title}</p>
                <p className="text-[11.5px] text-ink-muted">{p.subtitle}</p>
              </Link>
            ))}
          </div>
        </section>
      </div>

      {/* ── Footer band ─────────────────────────────── */}
      <footer className="relative mt-3 bg-[#120b26]/90">
        <div className="mx-auto flex max-w-[1560px] flex-wrap items-center justify-center gap-x-12 gap-y-3 px-6 py-3.5 text-[13px] text-white/85">
          {footer.map(({ label, icon: Icon }) => (
            <span key={label} className="inline-flex items-center gap-2.5">
              <Icon size={18} className="text-white/80" />
              {label}
            </span>
          ))}
        </div>
      </footer>
    </div>
  );
}
