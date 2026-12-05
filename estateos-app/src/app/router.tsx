import { createBrowserRouter, Navigate } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { MobileLayout } from '@/components/layout/MobileLayout';
import { ShowcasePage } from '@/features/showcase/ShowcasePage';
import { ResidentDashboard } from '@/features/resident/ResidentDashboard';
import { MobileHome } from '@/features/resident/mobile/MobileHome';
import { GenerateVisitorPass } from '@/features/resident/mobile/GenerateVisitorPass';
import { MobilePlaceholder } from '@/features/resident/mobile/MobilePlaceholder';
import { GateDashboard } from '@/features/security/GateDashboard';
import { AdminDashboard } from '@/features/admin/AdminDashboard';
import { FinanceDashboard } from '@/features/finance/FinanceDashboard';
import {
  Announcements,
  ComingSoon,
  Community,
  FacilityBooking,
  Household,
  Maintenance,
  Payments,
  Reports,
  Settings,
  VisitorManagement,
} from '@/features/modules';

export const router = createBrowserRouter([
  { path: '/', element: <ShowcasePage /> },

  {
    path: '/resident',
    element: <AppShell role="resident" />,
    children: [
      { index: true, element: <ResidentDashboard /> },
      { path: 'visitors', element: <VisitorManagement /> },
      { path: 'payments', element: <Payments /> },
      { path: 'maintenance', element: <Maintenance /> },
      { path: 'announcements', element: <Announcements /> },
      { path: 'community', element: <Community /> },
      { path: 'bookings', element: <FacilityBooking /> },
      { path: 'household', element: <Household /> },
      { path: 'settings', element: <Settings /> },
    ],
  },

  {
    path: '/security',
    element: <AppShell role="security" />,
    children: [
      { index: true, element: <GateDashboard /> },
      { path: '*', element: <ComingSoon dark /> },
    ],
  },

  {
    path: '/admin',
    element: <AppShell role="admin" />,
    children: [
      { index: true, element: <AdminDashboard /> },
      { path: 'visitors', element: <VisitorManagement /> },
      { path: 'maintenance', element: <Maintenance /> },
      { path: 'announcements', element: <Announcements /> },
      { path: 'reports', element: <Reports /> },
      { path: 'settings', element: <Settings /> },
      { path: '*', element: <ComingSoon /> },
    ],
  },

  {
    path: '/treasurer',
    element: <AppShell role="treasurer" />,
    children: [
      { index: true, element: <FinanceDashboard /> },
      { path: 'collections', element: <Payments /> },
      { path: 'invoices', element: <Payments /> },
      { path: 'reports', element: <Reports /> },
      { path: 'settings', element: <Settings /> },
      { path: '*', element: <ComingSoon /> },
    ],
  },

  {
    path: '/m',
    element: <MobileLayout />,
    children: [
      { index: true, element: <MobileHome /> },
      { path: 'visitor-pass', element: <GenerateVisitorPass /> },
      { path: '*', element: <MobilePlaceholder /> },
    ],
  },

  { path: '*', element: <Navigate to="/" replace /> },
]);
