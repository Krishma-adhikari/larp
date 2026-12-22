-- Standalone. Run once in Supabase SQL Editor. Does not alter existing game tables.
begin;
create table if not exists public.four_days_slots (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  slot smallint not null check(slot between 0 and 4),
  revision uuid not null,
  state jsonb not null check(jsonb_typeof(state)='object' and state->>'mode'='full'),
  primary key(user_id,slot)
);
alter table public.four_days_slots enable row level security;
revoke all on public.four_days_slots from public, anon, authenticated;
grant select,insert,update on public.four_days_slots to authenticated;
drop policy if exists fd_owner on public.four_days_slots;
create policy fd_owner on public.four_days_slots for all to authenticated
 using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);

-- Opt-in totals. Only aggregate gameplay decisions, no identity or arbitrary text.
create table if not exists public.four_days_counts(
  low_budget boolean not null,
  left_early boolean not null,
  asked_teacher boolean not null
);
alter table public.four_days_counts enable row level security;
revoke all on public.four_days_counts from public,anon,authenticated;
grant insert on public.four_days_counts to authenticated;
drop policy if exists fd_submit on public.four_days_counts;
create policy fd_submit on public.four_days_counts for insert to authenticated with check (true);
create or replace view public.four_days_impact with (security_invoker=true) as
select count(*) as playthroughs,
 count(*) filter(where low_budget) as below_ten_rupees,
 count(*) filter(where left_early) as early_departures,
 count(*) filter(where asked_teacher) as teacher_support
from public.four_days_counts;
revoke all on public.four_days_impact from public,anon,authenticated;
commit;
-- Admin dashboard in SQL Editor
select * from public.four_days_impact;
