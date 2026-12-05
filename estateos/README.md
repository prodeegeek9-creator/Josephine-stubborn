# EstateOS

EstateOS is a mobile-first estate operations platform concept for visitor access, security, resident services, estate administration and finance.

## Current status

This branch introduces an isolated UI starter under `/estateos`. The existing PuppyPlace.ng site at the repository root and the `main` branch are intentionally untouched.

## Preview

Open [estateos/index.html](./index.html) in a browser. The current page is a responsive, static dashboard concept with desktop navigation, mobile bottom navigation, operational summary cards, recent gate activity and estate activity feed.

## Planned modules

- Visitor passes: QR/PIN access, schedules, expiry, revocation and entry/exit logs
- Residents and households: property directory, occupants and approvals
- Gate operations: guard workspace, offline verification and shift handover
- Security: incidents, patrol checkpoints and emergency response
- Finance: dues, levies, token ledger, payment reconciliation and receipts
- Estate operations: deliveries, maintenance, announcements and facility booking
- Administration: roles, permissions, audit trail and reporting

## Proposed stack

- Next.js / React and TypeScript
- Supabase Auth and PostgreSQL
- Supabase Realtime and Storage
- Paystack for payments
- PWA capabilities with IndexedDB for offline gate workflows

These are proposed choices, not implemented integrations. No live resident data, payment processing, authentication or access-control decisions are present in this UI prototype.

## Security principles

- Enforce authorization in backend policies, not only in the UI.
- Keep an append-only audit trail for access and financial events.
- Use cryptographically secure, expiring, single-use visitor credentials.
- Minimize collection and retention of visitor personal data.
- Treat offline verification as a bounded-risk workflow with visible sync status and revocation limits.
