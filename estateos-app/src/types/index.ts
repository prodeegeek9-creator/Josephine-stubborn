export type Role = 'resident' | 'security' | 'admin' | 'treasurer';

export interface Estate {
  id: string;
  name: string;
  households: number;
  residents: number;
}

export interface User {
  id: string;
  name: string;
  shortName: string;
  role: Role;
  roleLabel: string;
  avatar: string; // initials-seed or image url
  house?: string;
}

export type VisitorStatus = 'expected' | 'inside' | 'checked-out' | 'expired';

export interface Visitor {
  id: string;
  name: string;
  phone: string;
  host: string;
  house: string;
  purpose: string;
  date: string;
  time?: string;
  code: string;
  status: VisitorStatus;
  vehicle?: string;
}

export type ActivityKind = 'visitor' | 'maintenance' | 'payment' | 'incident';

export interface ActivityItem {
  id: string;
  kind: ActivityKind;
  title: string;
  subtitle: string;
  time: string;
}

export type PaymentStatus = 'paid' | 'pending' | 'overdue';

export interface Invoice {
  id: string;
  title: string;
  household: string;
  amount: number;
  due: string;
  status: PaymentStatus;
}

export type TicketStatus = 'open' | 'in-progress' | 'resolved';

export interface MaintenanceTicket {
  id: string;
  title: string;
  category: string;
  location: string;
  reportedBy: string;
  date: string;
  status: TicketStatus;
  priority: 'low' | 'medium' | 'high';
}

export interface Announcement {
  id: string;
  title: string;
  body: string;
  date: string;
  author: string;
  tag: 'Utility' | 'Security' | 'Event' | 'General';
  pinned?: boolean;
}

export interface Facility {
  id: string;
  name: string;
  capacity: number;
  pricePerHour: number;
  color: string;
}

export interface Booking {
  id: string;
  facilityId: string;
  bookedBy: string;
  date: string;
  slot: string;
}

export interface GateEvent {
  id: string;
  visitor: string;
  house: string;
  direction: 'in' | 'out';
  time: string;
}

export interface HouseholdMember {
  id: string;
  name: string;
  relation: string;
  phone: string;
  access: 'full' | 'limited';
}

export interface NavItem {
  label: string;
  to: string;
  icon: import('lucide-react').LucideIcon;
}
