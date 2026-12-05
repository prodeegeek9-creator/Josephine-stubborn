/**
 * Data access layer. Screens import from here, never from `mock.ts` directly.
 * Replace these with real API calls (fetch / React Query) when a backend exists.
 */
import * as db from './mock';

export const api = {
  estates: () => db.estates,
  currentUser: (role: keyof typeof db.users) => db.users[role],
  visitors: () => db.visitors,
  residentActivity: () => db.residentActivity,
  residentGlance: () => db.residentGlance,
  gateStats: () => db.gateStats,
  gateEvents: () => db.gateEvents,
  adminStats: () => db.adminStats,
  weeklyVisitors: () => db.weeklyVisitors,
  financeSummary: () => db.financeSummary,
  collectionsTrend: () => db.collectionsTrend,
  invoices: () => db.invoices,
  tickets: () => db.tickets,
  announcements: () => db.announcements,
  facilities: () => db.facilities,
  bookings: () => db.bookings,
  household: () => db.household,
  marketplace: () => db.marketplace,
};
