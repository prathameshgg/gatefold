create table public.gatefold_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  revision bigint not null check (revision > 0),
  progress jsonb not null,
  planner jsonb not null,
  mocks jsonb not null default '[]'::jsonb check (jsonb_typeof(mocks) = 'array')
);
alter table public.gatefold_progress enable row level security;
revoke all on public.gatefold_progress from public, anon, authenticated;
grant select, insert, update on public.gatefold_progress to authenticated;
create policy own_progress on public.gatefold_progress for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
