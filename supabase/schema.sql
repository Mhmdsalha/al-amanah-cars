-- Run once on a new Supabase project, from the SQL editor.
--
-- Who can do what:
--   visitors  read cars that are not sold, and nothing else
--   staff     signed-in users listed in public.staff: manage cars and read sell requests
--   server    the service role key: saves sell requests and counts attempts
-- Being signed in gives no access by itself. The user must also be listed in public.staff.

begin;

-- Supabase may grant every table to the API roles by default. Each grant here is explicit instead.
alter default privileges in schema public revoke all on tables from anon, authenticated;
alter default privileges in schema public revoke execute on functions from public, anon, authenticated;

create schema private;
revoke all on schema private from public;
grant usage on schema private to authenticated;

create table public.staff (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

create table public.cars (
  -- Text, so the demo cars keep the ids used in existing links.
  id text primary key default gen_random_uuid()::text check (id ~ '^[a-z0-9-]{1,64}$'),
  title text not null check (char_length(title) between 1 and 120),
  brand text not null check (char_length(brand) between 1 and 60),
  category text not null check (category in ('german', 'korean', 'electric')),
  year int not null check (year between 1980 and 2100),
  mileage int not null check (mileage between 0 and 2000000),
  price int not null check (price between 1 and 10000000),
  fuel_type text not null check (char_length(fuel_type) between 1 and 40),
  transmission text not null check (char_length(transmission) between 1 and 40),
  color text not null check (char_length(color) between 1 and 40),
  condition text not null check (char_length(condition) between 1 and 40),
  description text check (char_length(description) <= 2000),
  images text[] not null default '{}' check (cardinality(images) <= 12),
  is_featured boolean not null default false,
  status text not null default 'available' check (status in ('available', 'reserved', 'sold')),
  created_at timestamptz not null default now()
);

create index cars_created_at_idx on public.cars (created_at desc);

create table public.sell_requests (
  id uuid primary key default gen_random_uuid(),
  owner_name text not null check (char_length(owner_name) between 2 and 80),
  owner_phone text not null check (owner_phone ~ '^\+?[0-9]{8,15}$'),
  car_brand text not null check (char_length(car_brand) between 1 and 60),
  car_model text not null check (char_length(car_model) between 1 and 80),
  car_year int not null check (car_year between 1980 and 2100),
  car_mileage int not null check (car_mileage between 0 and 2000000),
  car_price int check (car_price between 1 and 10000000),
  car_description text check (char_length(car_description) <= 1000),
  -- Paths inside the private sell-request-photos bucket.
  images text[] not null default '{}' check (cardinality(images) <= 6),
  status text not null default 'new' check (status in ('new', 'reviewed', 'listed', 'rejected')),
  created_at timestamptz not null default now()
);

create index sell_requests_created_at_idx on public.sell_requests (created_at desc);

-- Runs as its owner so that policies can check the list without giving anyone access to it.
create function private.is_staff() returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (select 1 from public.staff where user_id = (select auth.uid()));
$$;

revoke execute on function private.is_staff() from public;
grant execute on function private.is_staff() to authenticated;

alter table public.staff enable row level security;
alter table public.cars enable row level security;
alter table public.sell_requests enable row level security;

revoke all on public.staff, public.cars, public.sell_requests from anon, authenticated;

grant select on public.staff to authenticated;
create policy "Staff can see their own entry" on public.staff
  for select to authenticated using (user_id = (select auth.uid()));

grant select on public.cars to anon, authenticated;
grant insert, update, delete on public.cars to authenticated;
create policy "Everyone can see cars that are not sold" on public.cars
  for select to anon, authenticated using (status <> 'sold');
create policy "Staff can see every car" on public.cars
  for select to authenticated using ((select private.is_staff()));
create policy "Staff can add cars" on public.cars
  for insert to authenticated with check ((select private.is_staff()));
create policy "Staff can change cars" on public.cars
  for update to authenticated using ((select private.is_staff())) with check ((select private.is_staff()));
create policy "Staff can delete cars" on public.cars
  for delete to authenticated using ((select private.is_staff()));

-- Visitors have no access here at all. Staff can change only the status, not what the owner wrote.
grant select, delete on public.sell_requests to authenticated;
grant update (status) on public.sell_requests to authenticated;
create policy "Staff can see sell requests" on public.sell_requests
  for select to authenticated using ((select private.is_staff()));
create policy "Staff can change the status" on public.sell_requests
  for update to authenticated using ((select private.is_staff())) with check ((select private.is_staff()));
create policy "Staff can delete sell requests" on public.sell_requests
  for delete to authenticated using ((select private.is_staff()));

grant select, insert, update, delete on public.staff, public.cars, public.sell_requests to service_role;

-- Counted in the database because each server instance has its own memory.
create table private.attempts (
  key text not null,
  attempted_at timestamptz not null default now()
);

create index attempts_key_idx on private.attempts (key, attempted_at);
alter table private.attempts enable row level security;

/* Records an attempt and returns true when the limit was already reached. */
create function public.is_over_limit(attempt_key text, max_attempts int, window_seconds int) returns boolean
language plpgsql security definer set search_path = ''
as $$
begin
  -- Stops parallel requests from all reading the count before any of them is recorded.
  perform pg_advisory_xact_lock(hashtextextended(attempt_key, 0));
  delete from private.attempts where attempted_at < now() - interval '1 day';

  if (
    select count(*) from private.attempts
    where key = attempt_key and attempted_at > now() - make_interval(secs => window_seconds)
  ) >= max_attempts then
    return true;
  end if;

  insert into private.attempts (key) values (attempt_key);
  return false;
end;
$$;

revoke execute on function public.is_over_limit(text, int, int) from public, anon, authenticated;
grant execute on function public.is_over_limit(text, int, int) to service_role;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values
  ('car-images', 'car-images', true, 3145728, '{image/jpeg}'),
  ('sell-request-photos', 'sell-request-photos', false, 3145728, '{image/jpeg}');

-- The public bucket serves files by URL without a policy, so visitors cannot list its contents.
create policy "Staff can see photos" on storage.objects
  for select to authenticated
  using (bucket_id in ('car-images', 'sell-request-photos') and (select private.is_staff()));
create policy "Staff can add car photos" on storage.objects
  for insert to authenticated with check (bucket_id = 'car-images' and (select private.is_staff()));
create policy "Staff can delete photos" on storage.objects
  for delete to authenticated
  using (bucket_id in ('car-images', 'sell-request-photos') and (select private.is_staff()));

commit;
