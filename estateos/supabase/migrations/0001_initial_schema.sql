-- EstateOS initial schema
-- Apply in a new Supabase project using the SQL editor or Supabase CLI.
-- Never expose the service-role key to client applications.

create extension if not exists pgcrypto;

create type public.member_role as enum ('estate_admin', 'security_guard', 'resident', 'treasurer');
create type public.visitor_status as enum ('scheduled', 'inside', 'exited', 'revoked', 'denied', 'expired');
create type public.incident_status as enum ('open', 'acknowledged', 'in_progress', 'resolved', 'closed');

create table public.estates (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  timezone text not null default 'Africa/Lagos',
  created_at timestamptz not null default now()
);

create table public.properties (
  id uuid primary key default gen_random_uuid(),
  estate_id uuid not null references public.estates(id) on delete cascade,
  property_code text not null,
  address_label text not null,
  created_at timestamptz not null default now(),
  unique (estate_id, property_code),
  unique (id, estate_id)
);

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  phone text,
  created_at timestamptz not null default now()
);

create table public.estate_memberships (
  id uuid primary key default gen_random_uuid(),
  estate_id uuid not null references public.estates(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  role public.member_role not null,
  property_id uuid,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  unique (estate_id, user_id),
  foreign key (property_id, estate_id) references public.properties(id, estate_id)
);

create table public.visitor_passes (
  id uuid primary key default gen_random_uuid(),
  estate_id uuid not null references public.estates(id) on delete cascade,
  property_id uuid not null,
  created_by uuid not null references public.profiles(id),
  visitor_name text not null,
  visitor_phone text,
  vehicle_registration text,
  token_hash text not null unique,
  status public.visitor_status not null default 'scheduled',
  valid_from timestamptz not null,
  valid_until timestamptz not null,
  max_entries integer not null default 1 check (max_entries > 0),
  entries_used integer not null default 0 check (entries_used >= 0),
  created_at timestamptz not null default now(),
  foreign key (property_id, estate_id) references public.properties(id, estate_id),
  check (valid_until > valid_from),
  check (entries_used <= max_entries)
);

create table public.gate_events (
  id uuid primary key default gen_random_uuid(),
  estate_id uuid not null references public.estates(id) on delete cascade,
  pass_id uuid references public.visitor_passes(id),
  guard_id uuid references public.profiles(id),
  event_type text not null check (event_type in ('entry', 'exit', 'denied', 'manual_review')),
  gate_name text not null,
  occurred_at timestamptz not null default now(),
  notes text
);

create table public.incidents (
  id uuid primary key default gen_random_uuid(),
  estate_id uuid not null references public.estates(id) on delete cascade,
  reported_by uuid not null references public.profiles(id),
  assigned_to uuid references public.profiles(id),
  title text not null,
  description text,
  location_label text,
  status public.incident_status not null default 'open',
  created_at timestamptz not null default now(),
  resolved_at timestamptz
);

create table public.estate_announcements (
  id uuid primary key default gen_random_uuid(),
  estate_id uuid not null references public.estates(id) on delete cascade,
  author_id uuid not null references public.profiles(id),
  title text not null,
  body text not null,
  published_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.audit_events (
  id uuid primary key default gen_random_uuid(),
  estate_id uuid not null references public.estates(id) on delete cascade,
  actor_id uuid references public.profiles(id),
  action text not null,
  entity_type text not null,
  entity_id uuid,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index visitor_passes_estate_validity_idx on public.visitor_passes (estate_id, valid_from, valid_until);
create index visitor_passes_property_idx on public.visitor_passes (property_id, created_at desc);
create index gate_events_estate_time_idx on public.gate_events (estate_id, occurred_at desc);
create index incidents_estate_status_idx on public.incidents (estate_id, status, created_at desc);

create or replace function public.is_estate_member(target_estate uuid)
returns boolean language sql stable security definer set search_path = public
as $$
  select exists (
    select 1 from public.estate_memberships m
    where m.estate_id = target_estate and m.user_id = auth.uid() and m.is_active
  );
$$;

create or replace function public.has_estate_role(target_estate uuid, allowed_roles public.member_role[])
returns boolean language sql stable security definer set search_path = public
as $$
  select exists (
    select 1 from public.estate_memberships m
    where m.estate_id = target_estate and m.user_id = auth.uid()
      and m.is_active and m.role = any(allowed_roles)
  );
$$;

alter table public.estates enable row level security;
alter table public.properties enable row level security;
alter table public.profiles enable row level security;
alter table public.estate_memberships enable row level security;
alter table public.visitor_passes enable row level security;
alter table public.gate_events enable row level security;
alter table public.incidents enable row level security;
alter table public.estate_announcements enable row level security;
alter table public.audit_events enable row level security;

create policy "Members can view their estates" on public.estates for select using (public.is_estate_member(id));
create policy "Members can view estate properties" on public.properties for select using (public.is_estate_member(estate_id));
create policy "Users can view own profile" on public.profiles for select using (id = auth.uid());
create policy "Users can update own profile" on public.profiles for update using (id = auth.uid()) with check (id = auth.uid());
create policy "Members can view estate memberships" on public.estate_memberships for select using (public.is_estate_member(estate_id));
create policy "Residents and admins can view relevant passes" on public.visitor_passes for select
  using (public.has_estate_role(estate_id, array['estate_admin','security_guard','treasurer']::public.member_role[])
    or created_by = auth.uid());
create policy "Residents can create passes for their property" on public.visitor_passes for insert
  with check (created_by = auth.uid() and public.has_estate_role(estate_id, array['resident','estate_admin']::public.member_role[])
    and exists (select 1 from public.estate_memberships m where m.estate_id = estate_id and m.user_id = auth.uid() and m.property_id = property_id and m.is_active));
create policy "Estate members can view gate events" on public.gate_events for select using (public.is_estate_member(estate_id));
create policy "Security can record gate events" on public.gate_events for insert
  with check (public.has_estate_role(estate_id, array['security_guard','estate_admin']::public.member_role[]));
create policy "Members can view incidents" on public.incidents for select using (public.is_estate_member(estate_id));
create policy "Members can report incidents" on public.incidents for insert with check (reported_by = auth.uid() and public.is_estate_member(estate_id));
create policy "Admins can update incidents" on public.incidents for update
  using (public.has_estate_role(estate_id, array['estate_admin']::public.member_role[]))
  with check (public.has_estate_role(estate_id, array['estate_admin']::public.member_role[]));
create policy "Members can view published announcements" on public.estate_announcements for select
  using (public.is_estate_member(estate_id) and published_at is not null);
create policy "Admins can manage announcements" on public.estate_announcements for all
  using (public.has_estate_role(estate_id, array['estate_admin']::public.member_role[]))
  with check (public.has_estate_role(estate_id, array['estate_admin']::public.member_role[]));
create policy "Admins can read audit events" on public.audit_events for select
  using (public.has_estate_role(estate_id, array['estate_admin']::public.member_role[]));
create policy "Members can append audit events" on public.audit_events for insert
  with check (actor_id = auth.uid() and public.is_estate_member(estate_id));

-- Important follow-up before production:
-- Token issuance/redemption must be implemented as server-side RPCs with cryptographically
-- secure random secrets, hashes at rest, row locking, expiry checks and append-only gate logs.
-- Add an explicit, reviewed policy for tenant/household visibility and data retention.
