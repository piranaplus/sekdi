alter table public.programs add column if not exists included text;
alter table public.programs add column if not exists excluded text;
alter table public.programs add column if not exists seats_total integer not null default 0;

drop view if exists public.public_programs;
create view public.public_programs as
  select p.*, c.name as company_name, c.name_en as company_name_en,
         c.license as company_license, c.city as company_city,
         (select coalesce(sum(b.adults + b.children), 0)
            from public.bookings b
           where b.program_id = p.id and b.status <> 'cancelled') as seats_taken
  from public.programs p
  join public.companies c on c.id = p.company_id
  where p.status = 'active'
    and c.status = 'approved'
    and (p.valid_until is null or p.valid_until >= current_date);

drop policy if exists bookings_insert on public.bookings;
create policy bookings_insert on public.bookings for insert
  with check (exists (
    select 1 from public.programs p
    where p.id = program_id
      and p.status = 'active'
      and (p.valid_until is null or p.valid_until >= current_date)
      and (coalesce(p.seats_total, 0) = 0
           or (select coalesce(sum(b.adults + b.children), 0)
                 from public.bookings b
                where b.program_id = p.id and b.status <> 'cancelled')
              + adults + children <= p.seats_total)
  ));

select column_name from information_schema.columns
 where table_schema = 'public' and table_name = 'programs' and column_name in ('included','excluded','seats_total')
 order by column_name;
