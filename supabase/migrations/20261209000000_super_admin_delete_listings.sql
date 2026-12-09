-- Taisa Properties: only super admins may delete listings (CR-14 Stage 2).
-- Run once in the Supabase SQL Editor, AFTER 20261201000000_audit_logs.sql.
-- Safe to run again. Plots keep their own delete policy ("Admins can delete plots").
-- To undo: see the rollback at the bottom of this file.

begin;

drop policy if exists "Admins can delete listings" on public.land_listings;
drop policy if exists "Super admins can delete listings" on public.land_listings;

create policy "Super admins can delete listings"
  on public.land_listings for delete to authenticated
  using ((select private.is_super_admin()));

commit;

-- ROLLBACK (only if needed; run separately):
-- begin;
-- drop policy if exists "Super admins can delete listings" on public.land_listings;
-- create policy "Admins can delete listings"
--   on public.land_listings for delete to authenticated
--   using ((select private.is_admin()));
-- commit;
