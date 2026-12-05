import { EstateScene } from '@/components/illustrations/EstateScene';
import { useEstate } from '@/app/context';
import { api } from '@/data/api';
import { QuickActionCard, residentActions } from './QuickActions';
import { RecentActivity, TodayAtAGlance, TokenWallet } from './ResidentWidgets';
import { useGreeting } from './useGreeting';

export function ResidentDashboard() {
  const { estate } = useEstate();
  const hello = useGreeting();
  const firstName = api.currentUser('resident').name.split(' ')[0];

  return (
    <div className="px-5 pb-6 @3xl:px-6">
      {/* Hero */}
      <section className="relative -mx-5 overflow-hidden @3xl:-mx-6">
        <div className="absolute inset-y-0 right-0 w-[55%] max-w-[680px] @2xl:w-[72%]">
          <EstateScene estateName={estate.name} />
          <div className="absolute inset-0 bg-gradient-to-r from-[#f8f7fd] via-[#f8f7fd]/30 via-25% to-transparent to-50%" />
          <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#f8f7fd] to-transparent" />
        </div>
        <div className="relative min-h-[230px] px-5 pb-12 pt-7 @3xl:px-6">
          <h2 className="text-[24px] font-bold text-ink">
            {hello}, {firstName} <span aria-hidden>👋</span>
          </h2>
          <p className="mt-1 text-[13px] text-ink-soft">Here&apos;s what&apos;s happening in {estate.name} today.</p>
        </div>
      </section>

      {/* Quick actions */}
      <section className="relative -mt-6 grid grid-cols-2 gap-3 @2xl:grid-cols-4">
        {residentActions.map((a, i) => (
          <QuickActionCard key={a.title} action={a} featured={i === 0} />
        ))}
      </section>

      {/* Widgets */}
      <section className="mt-4 grid gap-3 @3xl:grid-cols-[1.05fr_1.15fr_.85fr]">
        <TodayAtAGlance />
        <RecentActivity />
        <TokenWallet />
      </section>
    </div>
  );
}
