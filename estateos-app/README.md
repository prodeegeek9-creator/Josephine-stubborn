# EstateOS — web app

A smarter way to run your estate: visitors, security, payments, maintenance
and community life in one place. React 18 + TypeScript + Vite + Tailwind CSS.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # typecheck + production build to dist/
```

## Routes

| Path            | Screen                                                     |
| --------------- | ---------------------------------------------------------- |
| `/`             | Product overview (every role's screen, live, side by side) |
| `/resident/*`   | Resident portal: dashboard, visitors, payments, maintenance, announcements, community, bookings, household, settings |
| `/security/*`   | Gate interface (dark theme): check-ins, QR scan, visitor code |
| `/admin/*`      | Estate executive dashboard                                 |
| `/treasurer/*`  | Finance dashboard: collections, invoices, reports          |
| `/m/*`          | Resident mobile app (full-screen on phones, device frame on desktop) |

## Structure

```
src/
  app/            App root, router, contexts (estate selection, preview mode)
  config/         Role-based navigation
  types/          Domain types (Visitor, Invoice, Ticket, …)
  data/           mock.ts (demo data) + api.ts (data-access layer; swap for real API)
  lib/            Helpers (Naira formatting, greeting, media query, cn)
  components/
    ui/           Design-system primitives: Button, Card, Badge, StatTile, Form controls, DataTable…
    charts/       Dependency-free SVG charts: LineChart, BarChart, DonutGauge
    layout/       AppShell (role-aware sidebar/topbar), PhoneFrame, MobileLayout, ScaledFrame
    illustrations/ Estate entrance illustration
  features/
    resident/     Desktop dashboard + mobile/ (home, visitor pass, bottom nav)
    security/     Gate dashboard
    admin/        Estate overview
    finance/      Financial overview
    modules/      Shared pages (Visitor Management, Payments, Maintenance, …)
    showcase/     The overview page at `/`
```

### Notes

- Layouts respond to their **container** width (Tailwind container queries), so
  the same screen works full-screen, on phones, and scaled down on the overview.
- All screens read data through `src/data/api.ts`; replace those functions with
  real requests when the backend is ready.
- Modules listed in navigation but not built yet render a `ComingSoon` page.
