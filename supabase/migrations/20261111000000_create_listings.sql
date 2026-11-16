-- Taisa Properties: land listings and development plots (Phase 3, CR-09).
-- Safe to read top to bottom. Run once on a new project (see CR-09 Section 1).

-- ---------------------------------------------------------------------------
-- Allowed values
-- ---------------------------------------------------------------------------
create type public.listing_kind as enum ('development', 'parcel');
create type public.land_category as enum ('residential', 'agricultural', 'commercial', 'mixed-use');
create type public.plot_status as enum ('available', 'reserved', 'sold');
create type public.publication_status as enum ('draft', 'published', 'archived');

-- Keeps the updated_at column current whenever a row changes.
create function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------------
-- Listings: a development (divided into plots) or a standalone parcel
-- ---------------------------------------------------------------------------
create table public.land_listings (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  kind public.listing_kind not null,
  title text not null check (length(trim(title)) > 0),
  summary text not null,
  description text not null,
  county text not null check (length(trim(county)) > 0),
  town text not null check (length(trim(town)) > 0),
  category public.land_category not null,
  -- Parcel-only fields (must be empty for developments; see the check below)
  size_acres numeric(12, 3) check (size_acres > 0),
  price_kes bigint check (price_kes >= 0),
  parcel_status public.plot_status,
  -- Only 'published' listings are visible to the public.
  publication_status public.publication_status not null default 'draft',
  -- True for placeholder data. Real listings leave this false.
  is_sample boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  -- Lets plots point at "this listing, and it must be a development".
  constraint land_listings_id_kind_key unique (id, kind),
  constraint land_listings_fields_match_kind check (
    (kind = 'parcel' and size_acres is not null and price_kes is not null and parcel_status is not null)
    or
    (kind = 'development' and size_acres is null and price_kes is null and parcel_status is null)
  )
);

create index land_listings_publication_status_idx on public.land_listings (publication_status);

create trigger land_listings_set_updated_at
  before update on public.land_listings
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Plots: the individual pieces of land inside a development
-- ---------------------------------------------------------------------------
create table public.development_plots (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid not null,
  -- Always 'development'. Together with listing_id it guarantees a plot can only
  -- belong to a development, never to a standalone parcel.
  listing_kind public.listing_kind not null default 'development' check (listing_kind = 'development'),
  plot_number text not null check (length(trim(plot_number)) > 0),
  size_acres numeric(12, 3) not null check (size_acres > 0),
  price_kes bigint not null check (price_kes >= 0),
  status public.plot_status not null default 'available',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint development_plots_listing_fkey
    foreign key (listing_id, listing_kind)
    references public.land_listings (id, kind)
    on delete cascade,
  constraint development_plots_number_key unique (listing_id, plot_number)
);

create index development_plots_listing_id_idx on public.development_plots (listing_id);

create trigger development_plots_set_updated_at
  before update on public.development_plots
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Security
-- Row Level Security is on, and with no write policies nobody can write through
-- the public API. The public may only READ published listings and their plots.
-- ---------------------------------------------------------------------------
alter table public.land_listings enable row level security;
alter table public.development_plots enable row level security;

create policy "Published listings are public"
  on public.land_listings
  for select
  to anon, authenticated
  using (publication_status = 'published');

create policy "Plots of published listings are public"
  on public.development_plots
  for select
  to anon, authenticated
  using (
    exists (
      select 1
      from public.land_listings
      where land_listings.id = development_plots.listing_id
        and land_listings.publication_status = 'published'
    )
  );

-- Supabase no longer exposes new tables automatically, so grant access explicitly.
-- Start from nothing, then give the public API roles read-only access.
revoke all on table public.land_listings from anon, authenticated;
revoke all on table public.development_plots from anon, authenticated;
grant select on table public.land_listings to anon, authenticated;
grant select on table public.development_plots to anon, authenticated;

-- The server-side admin role (used by trusted backend code later).
grant all on table public.land_listings to service_role;
grant all on table public.development_plots to service_role;
