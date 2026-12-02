-- Taisa Properties: audit log of changes to listings and plots (Phase 4, CR-12a).
-- Run once, AFTER 20261117000000_staff_roles_and_admin_policies.sql.
-- Nothing in the existing tables or data is changed. This only adds a log table and
-- the triggers that fill it in.

begin;

-- ---------------------------------------------------------------------------
-- The log. Rows are added only by the trigger function further down.
-- ---------------------------------------------------------------------------
create table public.audit_logs (
  -- A running number, so the order of events is always clear.
  id bigint generated always as identity primary key,
  occurred_at timestamptz not null default now(),
  table_name text not null,
  record_id uuid not null,
  action text not null check (action in ('insert', 'update', 'delete')),
  -- Who made the change. Empty means it was made outside the website, for example in
  -- the Supabase SQL Editor or Table Editor. Deliberately NOT a foreign key: deleting
  -- a staff account must never erase the history of what they did.
  actor_id uuid,
  -- The person's role at that moment (roles can change later).
  actor_role public.staff_role,
  -- Updates only: the names of the fields that changed.
  changed_fields text[],
  -- Insert: new_values holds the whole new row.
  -- Update: both hold only the fields that changed (before and after).
  -- Delete: old_values holds the whole removed row.
  old_values jsonb,
  new_values jsonb
);

create index audit_logs_record_idx on public.audit_logs (table_name, record_id);
create index audit_logs_occurred_at_idx on public.audit_logs (occurred_at desc);

-- ---------------------------------------------------------------------------
-- Who may read it: super admins only. Nobody can write through the public API;
-- the log can only grow through the trigger function below.
-- ---------------------------------------------------------------------------
create function private.is_super_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles
    where id = (select auth.uid()) and role = 'super_admin'
  );
$$;

revoke all on function private.is_super_admin() from public, anon;
grant execute on function private.is_super_admin() to authenticated;

alter table public.audit_logs enable row level security;

create policy "Super admins can read the audit log"
  on public.audit_logs for select to authenticated
  using ((select private.is_super_admin()));

-- Read-only for everyone, even the server-side role: the log is append-only.
revoke all on table public.audit_logs from anon, authenticated, service_role;
grant select on table public.audit_logs to authenticated;
grant select on table public.audit_logs to service_role;

-- ---------------------------------------------------------------------------
-- The trigger function: runs inside the same transaction as the change, so a
-- change can never be saved without its log row (and vice versa).
-- It assumes the table has a uuid column called id (both tables do).
-- ---------------------------------------------------------------------------
create function private.log_row_change()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_actor uuid := auth.uid();
  v_role public.staff_role;
  v_old jsonb;
  v_new jsonb;
  v_changed text[];
  v_old_changed jsonb;
  v_new_changed jsonb;
begin
  if v_actor is not null then
    select role into v_role from public.profiles where id = v_actor;
  end if;

  if tg_op = 'INSERT' then
    insert into public.audit_logs (table_name, record_id, action, actor_id, actor_role, new_values)
    values (tg_table_name, new.id, 'insert', v_actor, v_role, to_jsonb(new));

  elsif tg_op = 'UPDATE' then
    -- updated_at changes on every update, so it is left out of the comparison.
    v_old := to_jsonb(old) - 'updated_at';
    v_new := to_jsonb(new) - 'updated_at';

    select array_agg(k order by k) into v_changed
    from jsonb_object_keys(v_new) as k
    where (v_old -> k) is distinct from (v_new -> k);

    -- Nothing but updated_at changed, so there is nothing worth recording.
    if v_changed is null then
      return null;
    end if;

    select jsonb_object_agg(k, v_old -> k), jsonb_object_agg(k, v_new -> k)
      into v_old_changed, v_new_changed
    from unnest(v_changed) as k;

    insert into public.audit_logs
      (table_name, record_id, action, actor_id, actor_role, changed_fields, old_values, new_values)
    values
      (tg_table_name, new.id, 'update', v_actor, v_role, v_changed, v_old_changed, v_new_changed);

  elsif tg_op = 'DELETE' then
    insert into public.audit_logs (table_name, record_id, action, actor_id, actor_role, old_values)
    values (tg_table_name, old.id, 'delete', v_actor, v_role, to_jsonb(old));
  end if;

  return null;
end;
$$;

revoke all on function private.log_row_change() from public, anon, authenticated;

create trigger land_listings_audit
  after insert or update or delete on public.land_listings
  for each row execute function private.log_row_change();

create trigger development_plots_audit
  after insert or update or delete on public.development_plots
  for each row execute function private.log_row_change();

commit;
