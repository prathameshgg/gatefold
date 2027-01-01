-- Older clients update only progress and planner, leaving this field intact.
alter table if exists public.gatefold_progress
  add column if not exists mocks jsonb not null default '[]'::jsonb
  check (jsonb_typeof(mocks) = 'array');
