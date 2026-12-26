create table public.rsvps (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 1 and 100),
  attending boolean not null,
  guests int not null check (guests between 0 and 8),
  dietary text check (char_length(dietary) <= 300),
  message text check (char_length(message) <= 1000)
);
alter table public.rsvps enable row level security;
-- Visitors can add a reply but cannot read, change or delete any.
create policy "insert only" on public.rsvps for insert to anon with check (true);
grant insert on public.rsvps to anon;
