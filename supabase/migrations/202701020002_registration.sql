-- A project-wide signup budget. No IP addresses or usernames are logged here.
create schema if not exists gatefold_private;
revoke all on schema gatefold_private from public,anon,authenticated;
create table gatefold_private.signups (
  singleton boolean primary key default true check(singleton),
  bucket timestamptz not null,
  attempts int not null
);
create function public.gatefold_allow_signup() returns boolean
language sql security definer set search_path = '' as $$
  insert into gatefold_private.signups as s (bucket,attempts)
  values (date_trunc('minute',now()),1)
  on conflict (singleton) do update set
    attempts=case when s.bucket=excluded.bucket then s.attempts+1 else 1 end,
    bucket=excluded.bucket
  returning attempts<=12;
$$;
revoke all on function public.gatefold_allow_signup() from public, anon, authenticated;
grant execute on function public.gatefold_allow_signup() to service_role;
