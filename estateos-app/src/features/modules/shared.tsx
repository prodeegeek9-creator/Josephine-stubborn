import type { ReactNode } from 'react';
import type { Tone } from '@/components/ui';

export const Page = ({ children }: { children: ReactNode }) => <div className="px-5 py-5 @3xl:px-6">{children}</div>;

export const visitorTone: Record<string, Tone> = { expected: 'purple', inside: 'green', 'checked-out': 'gray', expired: 'red' };
export const payTone: Record<string, Tone> = { paid: 'green', pending: 'amber', overdue: 'red' };
export const ticketTone: Record<string, Tone> = { open: 'red', 'in-progress': 'amber', resolved: 'green' };
export const priorityTone: Record<string, Tone> = { low: 'gray', medium: 'amber', high: 'red' };
