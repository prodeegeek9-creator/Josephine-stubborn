import { useLocation } from 'react-router-dom';
import { Hammer } from 'lucide-react';
import { Card } from '@/components/ui';
import { Page } from './shared';

/** Placeholder for modules that are scaffolded in navigation but not built yet. */
export function ComingSoon({ dark }: { dark?: boolean }) {
  const { pathname } = useLocation();
  const name = pathname.split('/').pop()!.replace(/-/g, ' ');
  return (
    <Page>
      <Card className={dark ? 'border-white/10 bg-night-700 p-10 text-center text-white' : 'p-10 text-center'}>
        <Hammer className="mx-auto text-brand-500" size={32} />
        <h1 className="mt-3 text-lg font-bold capitalize">{name}</h1>
        <p className={dark ? 'mt-1 text-sm text-white/60' : 'mt-1 text-sm text-ink-muted'}>This module is scaffolded and ready to be built.</p>
      </Card>
    </Page>
  );
}
