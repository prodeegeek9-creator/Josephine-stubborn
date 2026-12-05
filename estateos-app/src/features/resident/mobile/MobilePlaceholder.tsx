import { useLocation } from 'react-router-dom';
import { BottomNav } from './BottomNav';

export function MobilePlaceholder() {
  const name = useLocation().pathname.split('/').pop();
  return (
    <div className="flex h-full flex-col bg-[#f8f7fd]">
      <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
        <p className="text-lg font-bold capitalize text-ink">{name}</p>
        <p className="mt-1 text-sm text-ink-muted">Coming soon to the mobile app.</p>
      </div>
      <BottomNav />
    </div>
  );
}
