-- Taisa Properties: staff roles and admin write access (Phase 3, CR-10).
-- Run once, AFTER 20261111000000_create_listings.sql.

-- ---------------------------------------------------------------------------
-- Staff profiles. Signing in proves WHO someone is; this table says what they
-- may DO. Nobody can edit it through the public API: Ryan changes it in the
-- Supabase SQL Editor.
-- ---------------------------------------------------------------------------
create type public.staff_role as enum ('super_admin', 'admin', 'viewer');

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  role public.staff_role not null,
  display_name text check (display_name is null or length(trim(display_name)) > 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

alter table public.profiles enable row level security;

-- A signed-in person can read only their own profile (the site uses this to find their role).
create policy "Staff can read their own profile"
  on public.profiles
  for select
  to authenticated
  using (id = (select auth.uid()));

-- Read-only for signed-in users; no write access at all through the API.
revoke all on table public.profiles from anon, authenticated;
grant select on table public.profiles to authenticated;
grant all on table public.profiles to service_role;

-- ---------------------------------------------------------------------------
-- Role checks, kept in a private schema that the public API does not expose.
-- ---------------------------------------------------------------------------
create schema if not exists private;
revoke all on schema private from public, anon;
grant usage on schema private to authenticated;

-- Any staff member (viewer, admin or super admin).
create function private.is_staff()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.profiles where id = (select auth.uid()));
$$;

-- Staff who may change data (admin or super admin).
create function private.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles
    where id = (select auth.uid()) and role in ('admin', 'super_admin')
  );
$$;

revoke all on function private.is_staff() from public, anon;
revoke all on function private.is_admin() from public, anon;
grant execute on function private.is_staff() to authenticated;
grant execute on function private.is_admin() to authenticated;

-- ---------------------------------------------------------------------------
-- Listings: staff can read everything (including drafts); only admins can change it.
-- These add to the existing "published listings are public" read policies.
-- ---------------------------------------------------------------------------
create policy "Staff can read all listings"
  on public.land_listings for select to authenticated
  using ((select private.is_staff()));

create policy "Admins can add listings"
  on public.land_listings for insert to authenticated
  with check ((select private.is_admin()));

create policy "Admins can update listings"
  on public.land_listings for update to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

create policy "Admins can delete listings"
  on public.land_listings for delete to authenticated
  using ((select private.is_admin()));

create policy "Staff can read all plots"
  on public.development_plots for select to authenticated
  using ((select private.is_staff()));

create policy "Admins can add plots"
  on public.development_plots for insert to authenticated
  with check ((select private.is_admin()));

create policy "Admins can update plots"
  on public.development_plots for update to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

create policy "Admins can delete plots"
  on public.development_plots for delete to authenticated
  using ((select private.is_admin()));

-- The grants that let the policies above take effect for signed-in users.
-- (Row Level Security still decides which rows; a viewer or a signed-in
-- stranger passes the grant but fails every write policy.)
grant insert, update, delete on table public.land_listings to authenticated;
grant insert, update, delete on table public.development_plots to authenticated;
