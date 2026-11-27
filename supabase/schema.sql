-- THE APOSTLE CYBERSECURITY ACADEMY
-- Run this entire script in Supabase SQL Editor.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text not null default '',
  role text not null default 'student'
    check (role in ('student','admin')),
  account_status text not null default 'active'
    check (account_status in ('active','suspended')),
  created_at timestamptz not null default now(),
  last_seen_at timestamptz
);

create table if not exists public.activity_logs (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  event_type text not null,
  section text,
  created_at timestamptz not null default now()
);

create index if not exists activity_logs_user_created_idx
on public.activity_logs(user_id, created_at desc);

create or replace function public.is_academy_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles p
    where p.id = (select auth.uid())
      and p.role = 'admin'
      and p.account_status = 'active'
  );
$$;

create or replace function public.handle_new_academy_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles(id,email,full_name)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'full_name','')
  )
  on conflict (id) do update
  set email = excluded.email;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created_academy
on auth.users;

create trigger on_auth_user_created_academy
after insert on auth.users
for each row
execute procedure public.handle_new_academy_user();

create or replace function public.record_academy_activity(
  p_event_type text,
  p_section text default null
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
begin
  if v_user_id is null then
    raise exception 'Authentication required';
  end if;

  if p_event_type not in (
    'academy_open',
    'section_open',
    'sign_in'
  ) then
    raise exception 'Unsupported event';
  end if;

  insert into public.activity_logs(
    user_id,event_type,section
  )
  values (
    v_user_id,
    p_event_type,
    left(coalesce(p_section,''),80)
  );

  update public.profiles
  set last_seen_at = now()
  where id = v_user_id;
end;
$$;

alter table public.profiles enable row level security;
alter table public.activity_logs enable row level security;

revoke all on public.profiles from anon, authenticated;
revoke all on public.activity_logs from anon, authenticated;

grant select on public.profiles to authenticated;
grant select on public.activity_logs to authenticated;

drop policy if exists "profile owner or admin can view"
on public.profiles;

create policy "profile owner or admin can view"
on public.profiles
for select
to authenticated
using (
  id = (select auth.uid())
  or (select public.is_academy_admin())
);

drop policy if exists "activity owner or admin can view"
on public.activity_logs;

create policy "activity owner or admin can view"
on public.activity_logs
for select
to authenticated
using (
  user_id = (select auth.uid())
  or (select public.is_academy_admin())
);

grant execute on function public.record_academy_activity(text,text)
to authenticated;

grant execute on function public.is_academy_admin()
to authenticated;
