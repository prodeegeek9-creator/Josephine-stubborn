import { usePreview } from '@/app/context';
import { greeting } from '@/lib/format';

/** Time-of-day greeting; fixed to "Good morning" in showcase previews. */
export function useGreeting() {
  const { preview } = usePreview();
  return preview ? 'Good morning' : greeting();
}
