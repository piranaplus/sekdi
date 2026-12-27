-- ============================================================
-- WEGHA migration 6 — no public prices + 25% commission split
-- ============================================================

-- 1) default platform share 25%
alter table public.settings alter column platform_commission set default 25;
update public.settings set platform_commission = 25 where id = 1;
alter table public.settings alter column marketer_rate set default 0;

-- 2) money split columns on bookings
alter table public.bookings add column if not exists platform_amount numeric default 0;
alter table public.bookings add column if not exists company_amount numeric default 0;
alter table public.bookings add column if not exists quoted_at timestamptz;

-- 3) public program view WITHOUT any price
drop view if exists public.public_programs;
create view public.public_programs as
select p.id, p.company_id, p.title, p.title_en, p.type, p.city, p.country, p.days,
       p.details, p.images, p.dates, p.valid_until, p.status, p.created_at,
       p.included, p.excluded, p.seats_total,
       coalesce((select sum(b.adults + b.children) from public.bookings b
                 where b.program_id = p.id and b.status <> 'cancelled'), 0) as seats_taken,
       c.name as company_name, c.name_en as company_name_en,
       c.license as company_license, c.city as company_city
from public.programs p
join public.companies c on c.id = p.company_id
where p.status = 'active' and c.status = 'approved';
grant select on public.public_programs to anon, authenticated;

-- 4) booking request: no price at all
create or replace function public.request_booking(
  p_program uuid, p_name text, p_phone text, p_email text, p_adults int, p_children int,
  p_date date, p_notes text, p_ref text, p_addons jsonb default '[]'::jsonb,
  p_gift jsonb default null, p_friend text default null
) returns public.bookings
language plpgsql security definer set search_path = public as $$
declare
  prog public.programs; co public.companies; taken int; rate numeric; mk public.marketers;
  code text; row public.bookings;
begin
  if coalesce(trim(p_phone), '') = '' then raise exception 'phone_required'; end if;
  select * into prog from public.programs where id = p_program;
  if prog.id is null then raise exception 'program_not_found'; end if;
  if prog.status <> 'active' then raise exception 'program_not_active'; end if;
  if prog.valid_until is not null and prog.valid_until < current_date then raise exception 'price_expired'; end if;
  select coalesce(sum(b.adults + b.children), 0) into taken
    from public.bookings b where b.program_id = prog.id and b.status <> 'cancelled';
  if coalesce(prog.seats_total, 0) > 0 and taken + greatest(p_adults,1) + coalesce(p_children,0) > prog.seats_total then
    raise exception 'sold_out';
  end if;
  select * into co from public.companies where id = prog.company_id;
  select coalesce((select platform_commission from public.settings where id = 1), 25) into rate;
  if co.commission is not null then rate := co.commission; end if;
  if coalesce(p_ref,'') <> '' then
    select * into mk from public.marketers where code = upper(p_ref) and status = 'active';
  end if;
  code := 'WGH-' || upper(substr(md5(random()::text), 1, 4));
  insert into public.bookings (
    code, program_id, company_id, customer_id, customer_name, phone, email,
    adults, children, travel_date, notes, status, total, fee, net,
    marketer_code, marketer_cut, price_at_booking, child_price_at_booking,
    price_valid_until, program_title, program_title_en, addons,
    gift_to, gift_message, friend_code, platform_amount, company_amount)
  values (
    code, prog.id, prog.company_id, auth.uid(), p_name, p_phone, nullif(p_email,''),
    greatest(p_adults,1), coalesce(p_children,0), p_date, nullif(p_notes,''), 'new',
    0, 0, 0,
    case when mk.id is null then null else mk.code end, 0,
    null, null, prog.valid_until, prog.title, prog.title_en, coalesce(p_addons,'[]'::jsonb),
    nullif(trim(coalesce(p_gift->>'to','')),''), nullif(trim(coalesce(p_gift->>'message','')),''),
    nullif(upper(trim(coalesce(p_friend,''))),''), 0, 0)
  returning * into row;
  return row;
end $$;
grant execute on function public.request_booking(uuid,text,text,text,int,int,date,text,text,jsonb,jsonb,text) to anon, authenticated;

-- 5) company/admin sets the price after quoting the customer
create or replace function public.set_booking_price(p_booking uuid, p_price numeric)
returns public.bookings
language plpgsql security definer set search_path = public as $$
declare b public.bookings; co public.companies; rate numeric; amt numeric; row public.bookings;
begin
  select * into b from public.bookings where id = p_booking;
  if b.id is null then raise exception 'booking_not_found'; end if;
  if not (public.is_admin() or b.company_id = public.my_company()) then raise exception 'not_allowed'; end if;
  if p_price is null or p_price < 0 then raise exception 'bad_price'; end if;
  select * into co from public.companies where id = b.company_id;
  select coalesce((select platform_commission from public.settings where id = 1), 25) into rate;
  if co.commission is not null then rate := co.commission; end if;
  amt := round(p_price * rate) / 100;
  update public.bookings
     set total = p_price, fee = amt, net = p_price - amt,
         platform_amount = amt, company_amount = p_price - amt, quoted_at = now()
   where id = b.id
   returning * into row;
  return row;
end $$;
grant execute on function public.set_booking_price(uuid,numeric) to authenticated;

-- 6) owner totals: per company and per month
create or replace function public.owner_commission()
returns json language sql security definer stable set search_path = public as $$
  select json_build_object(
    'totals', (select json_build_object(
        'sales', coalesce(sum(total),0),
        'platform', coalesce(sum(platform_amount),0),
        'companies', coalesce(sum(company_amount),0),
        'bookings', count(*)) from public.bookings where status in ('confirmed','done')),
    'by_company', coalesce((select json_agg(x order by x->>'company') from (
        select json_build_object('company', c.name, 'company_id', c.id,
               'sales', coalesce(sum(b.total),0),
               'platform', coalesce(sum(b.platform_amount),0),
               'bookings', count(b.id)) as x
        from public.companies c left join public.bookings b
             on b.company_id = c.id and b.status in ('confirmed','done')
        group by c.id, c.name) t), '[]'::json),
    'by_month', coalesce((select json_agg(y order by y->>'month') from (
        select json_build_object('month', to_char(date_trunc('month', coalesce(confirmed_at, created_at)), 'YYYY-MM'),
               'sales', coalesce(sum(total),0),
               'platform', coalesce(sum(platform_amount),0),
               'bookings', count(*)) as y
        from public.bookings where status in ('confirmed','done')
        group by date_trunc('month', coalesce(confirmed_at, created_at))) m), '[]'::json));
$$;
grant execute on function public.owner_commission() to authenticated;

-- 7) public booking lookup without money for the visitor
drop function if exists public.public_booking(text);
create or replace function public.public_booking(p_code text)
returns table (code text, program_id uuid, program_title text, program_title_en text, company_id uuid,
               company_name text, customer_name text, phone text, adults int, children int,
               travel_date date, status text, total numeric, quoted_at timestamptz,
               price_valid_until date, created_at timestamptz)
language sql security definer stable set search_path = public as $$
  select b.code, b.program_id, b.program_title, b.program_title_en, b.company_id,
         c.name, b.customer_name, b.phone, b.adults, b.children, b.travel_date, b.status,
         case when b.quoted_at is null then null else b.total end, b.quoted_at,
         b.price_valid_until, b.created_at
  from public.bookings b left join public.companies c on c.id = b.company_id
  where upper(b.code) = upper(p_code)
  limit 1;
$$;
grant execute on function public.public_booking(text) to anon, authenticated;

-- ============================================================
-- 8) lock price columns away from anonymous JSON
-- ============================================================

-- programs: only the owner company and the admin read the table (prices live here)
drop policy if exists programs_read on public.programs;
create policy programs_read on public.programs for select
  using (public.is_admin() or company_id = public.my_company());

-- booking insert still needs to know the program is bookable, without reading prices
create or replace function public.program_is_bookable(p_id uuid)
returns boolean language sql security definer stable set search_path = public as $$
  select exists (select 1 from public.programs pr join public.companies c on c.id = pr.company_id
                 where pr.id = p_id and pr.status = 'active' and c.status = 'approved'
                   and (pr.valid_until is null or pr.valid_until >= current_date));
$$;
grant execute on function public.program_is_bookable(uuid) to anon, authenticated;
drop policy if exists bookings_insert on public.bookings;
create policy bookings_insert on public.bookings for insert
  with check (public.program_is_bookable(program_id));

-- program_dates: staff only on the table, visitors get a price-free view
drop policy if exists program_dates_read on public.program_dates;
create policy program_dates_read on public.program_dates for select
  using (exists (select 1 from public.programs p where p.id = program_id
          and (p.company_id = public.my_company() or public.is_admin())));
revoke select on public.program_dates from anon;
drop view if exists public.program_dates_public;
create view public.program_dates_public as
  select d.id, d.program_id, d.date
  from public.program_dates d
  join public.programs p on p.id = d.program_id
  join public.companies c on c.id = p.company_id
  where p.status = 'active' and c.status = 'approved' and d.date >= current_date;
grant select on public.program_dates_public to anon, authenticated;

-- program_addons: same treatment
drop policy if exists addons_read on public.program_addons;
create policy addons_read on public.program_addons for select
  using (exists (select 1 from public.programs p where p.id = program_id
          and (p.company_id = public.my_company() or public.is_admin())));
revoke select on public.program_addons from anon;
drop view if exists public.program_addons_public;
create view public.program_addons_public as
  select a.id, a.program_id, a.title, a.note
  from public.program_addons a
  join public.programs p on p.id = a.program_id
  join public.companies c on c.id = p.company_id
  where p.status = 'active' and c.status = 'approved';
grant select on public.program_addons_public to anon, authenticated;

-- services: price stays inside
drop policy if exists services_read on public.services;
create policy services_read on public.services for select
  using (public.is_admin() or (auth.uid() is not null and company_id = public.my_company()));
revoke select on public.services from anon;
drop view if exists public.services_public;
create view public.services_public as
  select s.id, s.kind, s.title, s.country, s.days, s.notes, s.company_name, s.status
  from public.services s where s.status = 'active';
grant select on public.services_public to anon, authenticated;
