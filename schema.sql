-- ============================================================
-- SIFAR — Supabase schema (v1)
-- Run once in the SQL editor of project sunwvwvazcouzorfzalq
-- ============================================================
create extension if not exists pgcrypto;

-- 1. profiles: one row per auth user, holds the role
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'customer' check (role in ('customer','company','admin','marketer')),
  name text, phone text,
  created_at timestamptz not null default now()
);

-- 2. companies
create table if not exists public.companies (
  id uuid primary key default gen_random_uuid(),
  owner uuid references auth.users(id) on delete set null,
  name text not null, name_en text,
  license text not null, city text, country text default 'مصر',
  contact text, phone text, email text, license_url text,
  status text not null default 'pending' check (status in ('pending','approved','rejected','paused')),
  commission numeric(5,2) not null default 5 check (commission between 0 and 50),
  created_at timestamptz not null default now()
);

-- 3. programs
create table if not exists public.programs (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies(id) on delete cascade,
  title text not null, title_en text,
  type text not null check (type in ('internal','outbound','nile','cruise','flight','hotel')),
  city text, country text, days int default 0 check (days >= 0),
  price numeric(12,2) not null check (price >= 0),
  child_price numeric(12,2) default 0 check (child_price >= 0),
  currency text default 'EGP',
  details text,
  images text[] default '{}',
  dates date[] default '{}',
  status text not null default 'active' check (status in ('active','paused')),
  created_at timestamptz not null default now()
);
create index if not exists programs_company_idx on public.programs(company_id);
create index if not exists programs_type_idx on public.programs(type);

-- 4. bookings (a request, not a payment)
create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  code text unique not null,
  program_id uuid not null references public.programs(id) on delete restrict,
  company_id uuid not null references public.companies(id) on delete restrict,
  customer_id uuid references auth.users(id) on delete set null,
  customer_name text not null, phone text not null, email text,
  adults int not null default 1 check (adults >= 1),
  children int not null default 0 check (children >= 0),
  travel_date date, notes text,
  status text not null default 'new' check (status in ('new','confirmed','done','cancelled')),
  total numeric(12,2) not null, fee numeric(12,2) not null, net numeric(12,2) not null,
  marketer_code text, marketer_cut numeric(12,2) default 0,
  created_at timestamptz not null default now()
);
create index if not exists bookings_company_idx on public.bookings(company_id);
create index if not exists bookings_customer_idx on public.bookings(customer_id);

create table if not exists public.booking_documents (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references public.bookings(id) on delete cascade,
  title text not null, note text,
  created_at timestamptz not null default now()
);

-- 5. marketers
create table if not exists public.marketers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  name text, phone text, email text,
  code text unique not null,
  rate numeric(5,2) default 3 check (rate between 0 and 50),
  status text not null default 'active' check (status in ('active','paused')),
  created_at timestamptz not null default now()
);

-- 6. settings (single row)
create table if not exists public.settings (
  id int primary key default 1 check (id = 1),
  platform_commission numeric(5,2) not null default 5,
  marketer_rate numeric(5,2) not null default 3,
  updated_at timestamptz default now()
);
insert into public.settings (id) values (1) on conflict do nothing;

-- ============================================================
-- helpers
-- ============================================================
create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin');
$$;

create or replace function public.my_company() returns uuid
language sql stable security definer set search_path = public as $$
  select c.id from public.companies c where c.owner = auth.uid() limit 1;
$$;

-- ============================================================
-- RLS
-- ============================================================
alter table public.profiles  enable row level security;
alter table public.companies enable row level security;
alter table public.programs  enable row level security;
alter table public.bookings  enable row level security;
alter table public.booking_documents enable row level security;
alter table public.marketers  enable row level security;
alter table public.settings  enable row level security;

-- profiles: read own, admin reads all
drop policy if exists profiles_read on public.profiles;
create policy profiles_read on public.profiles for select
  using (id = auth.uid() or public.is_admin());
drop policy if exists profiles_insert on public.profiles;
create policy profiles_insert on public.profiles for insert
  with check (id = auth.uid() and role in ('customer','company','marketer'));
drop policy if exists profiles_update on public.profiles;
create policy profiles_update on public.profiles for update
  using (id = auth.uid() or public.is_admin())
  with check (id = auth.uid() or public.is_admin());

-- companies: public sees approved; owner sees own; admin sees all
drop policy if exists companies_read on public.companies;
create policy companies_read on public.companies for select
  using (status = 'approved' or owner = auth.uid() or public.is_admin());
drop policy if exists companies_insert on public.companies;
create policy companies_insert on public.companies for insert
  with check (owner = auth.uid() and status = 'pending');
drop policy if exists companies_update on public.companies;
create policy companies_update on public.companies for update
  using (owner = auth.uid() or public.is_admin())
  with check (owner = auth.uid() or public.is_admin());

-- programs: public sees active programs of approved companies
drop policy if exists programs_read on public.programs;
create policy programs_read on public.programs for select
  using (
    public.is_admin()
    or company_id = public.my_company()
    or (status = 'active' and exists (
      select 1 from public.companies c where c.id = company_id and c.status = 'approved'))
  );
drop policy if exists programs_write on public.programs;
create policy programs_write on public.programs for all
  using (company_id = public.my_company() or public.is_admin())
  with check (company_id = public.my_company() or public.is_admin());

-- bookings: anyone may request; customer sees own; company sees its own; admin sees all
drop policy if exists bookings_insert on public.bookings;
create policy bookings_insert on public.bookings for insert
  with check (true);
drop policy if exists bookings_read on public.bookings;
create policy bookings_read on public.bookings for select
  using (public.is_admin() or customer_id = auth.uid() or company_id = public.my_company());
drop policy if exists bookings_update on public.bookings;
create policy bookings_update on public.bookings for update
  using (public.is_admin() or company_id = public.my_company())
  with check (public.is_admin() or company_id = public.my_company());

-- documents
drop policy if exists docs_read on public.booking_documents;
create policy docs_read on public.booking_documents for select
  using (exists (
    select 1 from public.bookings b
    where b.id = booking_id
      and (public.is_admin() or b.customer_id = auth.uid() or b.company_id = public.my_company())
  ));
drop policy if exists docs_write on public.booking_documents;
create policy docs_write on public.booking_documents for all
  using (exists (
    select 1 from public.bookings b
    where b.id = booking_id and (public.is_admin() or b.company_id = public.my_company())
  ))
  with check (exists (
    select 1 from public.bookings b
    where b.id = booking_id and (public.is_admin() or b.company_id = public.my_company())
  ));

-- marketers
drop policy if exists marketers_read on public.marketers;
create policy marketers_read on public.marketers for select
  using (public.is_admin() or user_id = auth.uid());
drop policy if exists marketers_insert on public.marketers;
create policy marketers_insert on public.marketers for insert
  with check (user_id = auth.uid() or public.is_admin());
drop policy if exists marketers_update on public.marketers;
create policy marketers_update on public.marketers for update
  using (public.is_admin() or user_id = auth.uid())
  with check (public.is_admin() or user_id = auth.uid());

-- settings: public may read the two rates; only admin writes
drop policy if exists settings_read on public.settings;
create policy settings_read on public.settings for select using (true);
drop policy if exists settings_write on public.settings;
create policy settings_write on public.settings for update using (public.is_admin()) with check (public.is_admin());

-- ============================================================
-- public view used by the app (no RLS on views by default)
-- ============================================================
create or replace view public.public_programs as
  select p.*, c.name as company_name, c.name_en as company_name_en, c.license as company_license, c.city as company_city
  from public.programs p
  join public.companies c on c.id = p.company_id
  where p.status = 'active' and c.status = 'approved';

-- ============================================================
-- migration 2 (Dec 21, 2026): price rules from Mohamed
-- السعر من الشركة فقط + تاريخ صلاحية + تثبيت السعر وقت الحجز + تأكيد الشركة
-- ============================================================
alter table public.programs add column if not exists valid_until date;
alter table public.programs add column if not exists price_confirmed_at timestamptz;
alter table public.bookings add column if not exists price_at_booking numeric(12,2);
alter table public.bookings add column if not exists child_price_at_booking numeric(12,2);
alter table public.bookings add column if not exists price_valid_until date;
alter table public.bookings add column if not exists program_title text;
alter table public.bookings add column if not exists program_title_en text;

-- البرنامج ما يظهرش للجمهور بعد انتهاء صلاحية السعر
create or replace view public.public_programs as
  select p.*, c.name as company_name, c.name_en as company_name_en,
         c.license as company_license, c.city as company_city
  from public.programs p
  join public.companies c on c.id = p.company_id
  where p.status = 'active'
    and c.status = 'approved'
    and (p.valid_until is null or p.valid_until >= current_date);

-- الحجز لازم يكون لبرنامج سعره لسه ساري
drop policy if exists bookings_insert on public.bookings;
create policy bookings_insert on public.bookings for insert
  with check (exists (
    select 1 from public.programs p
    where p.id = program_id
      and p.status = 'active'
      and (p.valid_until is null or p.valid_until >= current_date)
  ));
