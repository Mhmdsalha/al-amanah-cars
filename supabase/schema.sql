create table cars (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  brand text not null,
  category text not null check (category in ('german','korean','electric')),
  year int not null,
  mileage int not null,
  price numeric not null,
  fuel_type text not null,
  transmission text not null,
  color text not null,
  condition text not null,
  description text,
  images text[] not null default '{}',
  is_featured boolean not null default false,
  created_at timestamptz not null default now()
);

create table sell_requests (
  id uuid primary key default gen_random_uuid(),
  owner_name text not null,
  owner_phone text not null,
  car_brand text not null,
  car_model text not null,
  car_year int not null,
  car_mileage int,
  car_price numeric,
  car_description text,
  images text[] not null default '{}',
  status text not null default 'new' check (status in ('new','reviewed','listed','rejected')),
  created_at timestamptz not null default now()
);

insert into storage.buckets (id, name, public)
values ('vehicle-images', 'vehicle-images', true)
on conflict (id) do nothing;

-- Storage object paths are created when files are uploaded:
-- vehicle-images/cars/{car_id}/...
-- vehicle-images/sell-requests/{request_id}/...
