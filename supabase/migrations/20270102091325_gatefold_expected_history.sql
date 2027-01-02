-- Keep supplementary attempts independent of bank and timed mock history.
alter table public.gatefold_progress
  add column if not exists expected jsonb not null default '[]'::jsonb
  check (jsonb_typeof(expected) = 'array');
