create table if not exists public.settings (
  id int primary key default 1 check (id = 1),
  data jsonb not null default '{}'
);
create table if not exists public.enquiries (
  ref text primary key,
  at timestamptz not null default now(),
  name text not null default '',
  phone text not null,
  speciality text not null default '',
  date text not null default '',
  message text not null default '',
  status text not null default 'New' check (status in ('New','Contacted','Booked','Closed'))
);
-- RLS on with no policies: only the server (secret key) can read or write
alter table public.settings enable row level security;
alter table public.enquiries enable row level security;
grant all on public.settings, public.enquiries to service_role;

create table if not exists public.content (key text primary key, data jsonb not null);
create table if not exists public.page_views (path text primary key, views bigint not null default 0);
alter table public.content enable row level security;
alter table public.page_views enable row level security;
grant all on public.content, public.page_views to service_role;
create or replace function public.hit(p text) returns void language sql as $$
  insert into public.page_views values (p, 1) on conflict (path) do update set views = page_views.views + 1;
$$;
revoke execute on function public.hit(text) from public, anon, authenticated;
grant execute on function public.hit(text) to service_role;
insert into storage.buckets (id, name, public) values ('media', 'media', true) on conflict do nothing;
