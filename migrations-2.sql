alter table public.programs add column if not exists valid_until date;
alter table public.programs add column if not exists price_confirmed_at timestamptz;
alter table public.bookings add column if not exists price_at_booking numeric(12,2);
alter table public.bookings add column if not exists child_price_at_booking numeric(12,2);
alter table public.bookings add column if not exists price_valid_until date;
alter table public.bookings add column if not exists program_title text;
alter table public.bookings add column if not exists program_title_en text;

drop view if exists public.public_programs;
create view public.public_programs as
  select p.*, c.name as company_name, c.name_en as company_name_en,
         c.license as company_license, c.city as company_city
  from public.programs p
  join public.companies c on c.id = p.company_id
  where p.status = 'active'
    and c.status = 'approved'
    and (p.valid_until is null or p.valid_until >= current_date);

drop policy if exists bookings_insert on public.bookings;
create policy bookings_insert on public.bookings for insert
  with check (exists (
    select 1 from public.programs p
    where p.id = program_id and p.status = 'active'
      and (p.valid_until is null or p.valid_until >= current_date)
  ));

insert into public.profiles (id, role, name)
  select id, 'admin', 'Platform admin' from auth.users where email = 'admin@sifar.app'
  on conflict (id) do update set role = 'admin';

select (select count(*) from public.profiles) as profiles,
       (select count(*) from public.companies) as companies,
       (select count(*) from public.programs) as programs;
