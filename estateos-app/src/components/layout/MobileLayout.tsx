import { Link, Outlet } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PhoneFrame } from './PhoneFrame';
import { useMediaQuery } from '@/lib/useMediaQuery';

/**
 * Resident mobile app layout: full-screen on phones, framed in a device
 * mock-up on larger screens so it can be demoed on desktop.
 */
export function MobileLayout() {
  const isPhone = useMediaQuery('(max-width: 520px)');
  if (isPhone) {
    return (
      <div className="h-[100dvh] pt-[env(safe-area-inset-top)]">
        <Outlet />
      </div>
    );
  }
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-5 bg-gradient-to-br from-[#150d2c] to-[#2b1760] py-8">
      <Link to="/" className="inline-flex items-center gap-1.5 text-sm font-medium text-white/80 hover:text-white">
        <ArrowLeft size={16} /> Back to overview
      </Link>
      <PhoneFrame>
        <Outlet />
      </PhoneFrame>
    </div>
  );
}
