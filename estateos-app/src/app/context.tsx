import { createContext, useContext, useState, type ReactNode } from 'react';
import { estates } from '@/data/mock';
import type { Estate } from '@/types';

/* ---------- Estate selection (multi-estate support) ---------- */

interface EstateCtx {
  estate: Estate;
  setEstateId: (id: string) => void;
  estates: Estate[];
}

const EstateContext = createContext<EstateCtx | null>(null);

export function EstateProvider({ children }: { children: ReactNode }) {
  const [id, setEstateId] = useState(estates[0]!.id);
  const estate = estates.find((e) => e.id === id) ?? estates[0]!;
  return <EstateContext.Provider value={{ estate, setEstateId, estates }}>{children}</EstateContext.Provider>;
}

export function useEstate() {
  const ctx = useContext(EstateContext);
  if (!ctx) throw new Error('useEstate must be used inside <EstateProvider>');
  return ctx;
}

/* ---------- Preview mode ----------
 * Screens rendered as thumbnails on the showcase page get `preview`:
 * fixed demo greeting, fixed active nav item, no focus traps, etc.
 */

interface PreviewCtx {
  preview: boolean;
  activePath?: string;
}

const PreviewContext = createContext<PreviewCtx>({ preview: false });

export const PreviewProvider = PreviewContext.Provider;
export const usePreview = () => useContext(PreviewContext);
