import { Link } from 'react-router-dom';
import { CalendarDays, CreditCard, QrCode, Wrench, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/cn';

export interface QuickAction {
  title: string;
  subtitle: string;
  icon: LucideIcon;
  to: string;
}

export const residentActions: QuickAction[] = [
  { title: 'Invite a Visitor', subtitle: 'Generate a pass', icon: QrCode, to: '/m/visitor-pass' },
  { title: 'Make a Payment', subtitle: 'Service charges & levies', icon: CreditCard, to: '/resident/payments' },
  { title: 'Report an Issue', subtitle: 'Maintenance request', icon: Wrench, to: '/resident/maintenance' },
  { title: 'Book a Facility', subtitle: 'Hall, court, etc.', icon: CalendarDays, to: '/resident/bookings' },
];

export function QuickActionCard({ action, featured }: { action: QuickAction; featured?: boolean }) {
  const Icon = action.icon;
  return (
    <Link
      to={action.to}
      className={cn(
        'group flex min-h-[112px] flex-col justify-between rounded-2xl p-4 transition hover:-translate-y-0.5',
        featured
          ? 'bg-gradient-to-br from-[#9b6dff] via-brand-600 to-brand-700 text-white shadow-[0_12px_28px_rgba(124,58,237,.4)]'
          : 'border border-[#ece8f7] bg-white shadow-card hover:border-brand-200',
      )}
    >
      <Icon size={24} strokeWidth={1.8} className={featured ? 'text-white' : 'text-brand-600'} />
      <div className="mt-4">
        <p className={cn('text-[14px] font-bold', featured ? 'text-white' : 'text-ink')}>{action.title}</p>
        <p className={cn('mt-0.5 text-[11.5px]', featured ? 'text-white/80' : 'text-ink-muted')}>{action.subtitle}</p>
      </div>
    </Link>
  );
}
