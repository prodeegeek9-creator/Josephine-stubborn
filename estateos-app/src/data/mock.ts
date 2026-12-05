/**
 * Mock data for the EstateOS demo. Every screen reads from here (through the
 * services in `src/data/api.ts`), so swapping to a real backend only touches
 * that layer.
 */
import type {
  ActivityItem,
  Announcement,
  Booking,
  Estate,
  Facility,
  GateEvent,
  HouseholdMember,
  Invoice,
  MaintenanceTicket,
  User,
  Visitor,
} from '@/types';

export const estates: Estate[] = [
  { id: 'greenview', name: 'Greenview Estate', households: 86, residents: 124 },
  { id: 'palm-court', name: 'Palm Court Estate', households: 54, residents: 78 },
  { id: 'lekki-gardens', name: 'Lekki Gardens Phase 2', households: 140, residents: 312 },
];

export const users: Record<string, User> = {
  resident: { id: 'u1', name: 'Tunde Adebayo', shortName: 'Tunde A.', role: 'resident', roleLabel: 'Resident', avatar: 'TA', house: 'House 12' },
  security: { id: 'u2', name: 'Officer Musa', shortName: 'Officer Musa', role: 'security', roleLabel: 'Security', avatar: 'OM' },
  admin: { id: 'u3', name: 'Admin', shortName: 'Admin', role: 'admin', roleLabel: 'Estate Executive', avatar: 'AD' },
  treasurer: { id: 'u4', name: 'Treasurer', shortName: 'Treasurer', role: 'treasurer', roleLabel: 'Finance', avatar: 'TR' },
};

export const visitors: Visitor[] = [
  { id: 'v1', name: 'Ademola Yusuf', phone: '0803 456 7890', host: 'Tunde A.', house: 'House 12', purpose: 'Meeting', date: 'Today, Jan 16', time: '10:24 AM', code: '482913', status: 'inside', vehicle: 'ABC 123 XY' },
  { id: 'v2', name: 'Chioma Okafor', phone: '0812 222 1940', host: 'Tunde A.', house: 'House 12', purpose: 'Family visit', date: 'Today, Jan 16', code: '119024', status: 'expected' },
  { id: 'v3', name: 'Ibrahim Bello', phone: '0705 870 3321', host: 'Tunde A.', house: 'House 12', purpose: 'Delivery', date: 'Today, Jan 16', code: '773410', status: 'expected' },
  { id: 'v4', name: 'Funke Ade', phone: '0909 111 2345', host: 'Mrs. Eze', house: 'House 4', purpose: 'Meeting', date: 'Jan 15', time: '4:10 PM', code: '650021', status: 'checked-out' },
  { id: 'v5', name: 'Kunle Martins', phone: '0802 765 4321', host: 'Mr. Obi', house: 'House 27', purpose: 'Contractor', date: 'Jan 15', time: '9:02 AM', code: '209381', status: 'checked-out', vehicle: 'LND 482 KJ' },
  { id: 'v6', name: 'Grace Nwosu', phone: '0813 004 5566', host: 'Tunde A.', house: 'House 12', purpose: 'Meeting', date: 'Jan 12', code: '558120', status: 'expired' },
];

export const residentActivity: ActivityItem[] = [
  { id: 'a1', kind: 'visitor', title: 'Visitor checked in', subtitle: 'Ademola R. • House 12', time: '10:24 AM' },
  { id: 'a2', kind: 'maintenance', title: 'Maintenance update', subtitle: 'Streetlight on Street 3 fixed', time: 'Yesterday' },
  { id: 'a3', kind: 'payment', title: 'Payment received', subtitle: 'Service charge – January', time: 'Jan 15' },
];

export const residentGlance = {
  expectedVisitors: 2,
  insideEstate: 1,
  incidents: 0,
  outstandingDues: 0,
  tokens: 24,
};

export const gateStats = { checkIns: 18, checkOuts: 17, inside: 1, incidents: 0 };

export const gateEvents: GateEvent[] = [
  { id: 'g1', visitor: 'Ademola Yusuf', house: 'House 12', direction: 'in', time: '10:24 AM' },
  { id: 'g2', visitor: 'Kunle Martins', house: 'House 27', direction: 'out', time: '10:02 AM' },
  { id: 'g3', visitor: 'DHL Courier', house: 'House 8', direction: 'in', time: '9:47 AM' },
  { id: 'g4', visitor: 'Funke Ade', house: 'House 4', direction: 'out', time: '9:15 AM' },
];

export const adminStats = { residents: 124, households: 86, visitors: 412, openIssues: 3, estateHealth: 92 };

export const weeklyVisitors = [
  { label: 'Mon', value: 62 },
  { label: 'Tue', value: 70 },
  { label: 'Wed', value: 58 },
  { label: 'Thu', value: 76 },
  { label: 'Fri', value: 96 },
  { label: 'Sat', value: 104 },
  { label: 'Sun', value: 142 },
];

export const financeSummary = {
  totalDue: 8_450_000,
  collected: 7_120_000,
  outstanding: 1_330_000,
  households: 124,
};

export const collectionsTrend = [
  { label: 'Aug', value: 1_900_000 },
  { label: 'Sep', value: 2_700_000 },
  { label: 'Oct', value: 4_300_000 },
  { label: 'Nov', value: 6_100_000 },
  { label: 'Dec', value: 7_000_000 },
  { label: 'Jan', value: 8_700_000 },
];

export const invoices: Invoice[] = [
  { id: 'INV-0142', title: 'Service charge – January', household: 'House 12', amount: 45_000, due: 'Jan 31', status: 'paid' },
  { id: 'INV-0143', title: 'Security levy – Q1', household: 'House 12', amount: 30_000, due: 'Feb 10', status: 'pending' },
  { id: 'INV-0131', title: 'Waste management – January', household: 'House 4', amount: 8_000, due: 'Jan 20', status: 'overdue' },
  { id: 'INV-0127', title: 'Service charge – January', household: 'House 27', amount: 45_000, due: 'Jan 31', status: 'paid' },
  { id: 'INV-0120', title: 'Road repair levy', household: 'House 8', amount: 25_000, due: 'Jan 25', status: 'pending' },
];

export const tickets: MaintenanceTicket[] = [
  { id: 'MT-201', title: 'Streetlight off', category: 'Electrical', location: 'Street 3', reportedBy: 'Tunde A.', date: 'Jan 14', status: 'resolved', priority: 'medium' },
  { id: 'MT-204', title: 'Burst pipe near gate', category: 'Plumbing', location: 'Main Entrance', reportedBy: 'Officer Musa', date: 'Jan 15', status: 'in-progress', priority: 'high' },
  { id: 'MT-205', title: 'Pothole on Close B', category: 'Roads', location: 'Close B', reportedBy: 'Mrs. Eze', date: 'Jan 16', status: 'open', priority: 'low' },
  { id: 'MT-206', title: 'Faulty borehole pump', category: 'Water', location: 'Pump house', reportedBy: 'Mr. Obi', date: 'Jan 16', status: 'open', priority: 'high' },
];

export const announcements: Announcement[] = [
  { id: 'n1', title: 'Power Maintenance', body: 'There will be a planned power shutdown on Saturday, Jan 18, from 9am – 2pm for transformer servicing.', date: 'Jan 16', author: 'Estate Executive', tag: 'Utility', pinned: true },
  { id: 'n2', title: 'New gate pass rules', body: 'All visitors must present a valid digital pass from February 1st. Paper passes will no longer be accepted.', date: 'Jan 14', author: 'Security Committee', tag: 'Security' },
  { id: 'n3', title: 'End of month sanitation', body: 'Monthly sanitation holds Saturday, Jan 25. Movement restricted 7am – 10am.', date: 'Jan 12', author: 'Estate Executive', tag: 'General' },
  { id: 'n4', title: 'Family fun day 🎉', body: 'Join us at the estate park on Feb 8 for games, food and music.', date: 'Jan 10', author: 'Social Committee', tag: 'Event' },
];

export const facilities: Facility[] = [
  { id: 'hall', name: 'Event Hall', capacity: 200, pricePerHour: 25_000, color: '#8b5cf6' },
  { id: 'court', name: 'Tennis Court', capacity: 4, pricePerHour: 5_000, color: '#22c55e' },
  { id: 'pool', name: 'Swimming Pool', capacity: 30, pricePerHour: 8_000, color: '#0ea5e9' },
  { id: 'gym', name: 'Gym', capacity: 20, pricePerHour: 3_000, color: '#f59e0b' },
];

export const bookings: Booking[] = [
  { id: 'b1', facilityId: 'hall', bookedBy: 'Tunde A.', date: 'Jan 18', slot: '2:00 – 6:00 PM' },
  { id: 'b2', facilityId: 'court', bookedBy: 'Mrs. Eze', date: 'Jan 17', slot: '7:00 – 8:00 AM' },
  { id: 'b3', facilityId: 'pool', bookedBy: 'Mr. Obi', date: 'Jan 19', slot: '10:00 – 12:00 PM' },
];

export const household: HouseholdMember[] = [
  { id: 'h1', name: 'Tunde Adebayo', relation: 'Primary resident', phone: '0803 000 1122', access: 'full' },
  { id: 'h2', name: 'Bisi Adebayo', relation: 'Spouse', phone: '0803 000 3344', access: 'full' },
  { id: 'h3', name: 'Mary (Nanny)', relation: 'Domestic staff', phone: '0811 222 9090', access: 'limited' },
  { id: 'h4', name: 'Sunday (Driver)', relation: 'Domestic staff', phone: '0705 333 4545', access: 'limited' },
];

export const marketplace = [
  { id: 'm1', title: 'Fresh farm eggs', seller: 'House 9', price: 3_500, tone: 'from-amber-200 to-orange-300' },
  { id: 'm2', title: 'Kids bicycle', seller: 'House 21', price: 40_000, tone: 'from-sky-200 to-indigo-300' },
  { id: 'm3', title: 'Home-made zobo', seller: 'House 3', price: 1_500, tone: 'from-rose-200 to-fuchsia-300' },
  { id: 'm4', title: 'Lost: brown dog', seller: 'House 17', price: 0, tone: 'from-emerald-200 to-teal-300' },
];
