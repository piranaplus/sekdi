create or replace function public.book_program(
  p_program uuid, p_name text, p_phone text, p_email text, p_adults int, p_children int,
  p_date date, p_notes text, p_ref text
) returns public.bookings
language plpgsql security definer set search_path = public as $$
declare
  prog public.programs;
  co public.companies;
  taken int;
  rate numeric;
  mrate numeric;
  mk public.marketers;
  total numeric;
  fee numeric;
  mcut numeric := 0;
  code text;
  row public.bookings;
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
  select coalesce((select platform_commission from public.settings where id = 1), 5) into rate;
  if co.commission is not null then rate := co.commission; end if;
  select coalesce((select marketer_rate from public.settings where id = 1), 3) into mrate;
  if coalesce(p_ref,'') <> '' then select * into mk from public.marketers where code = upper(p_ref) and status = 'active'; end if;
  total := coalesce(prog.price,0) * greatest(p_adults,1) + coalesce(prog.child_price,0) * coalesce(p_children,0);
  fee := round(total * rate) / 100;
  if mk.id is not null then mcut := round(total * mrate) / 100; end if;
  code := 'WGH-' || upper(substr(md5(random()::text), 1, 4));
  insert into public.bookings (
    code, program_id, company_id, customer_id, customer_name, phone, email,
    adults, children, travel_date, notes, status, total, fee, net,
    marketer_code, marketer_cut, price_at_booking, child_price_at_booking,
    price_valid_until, program_title, program_title_en)
  values (
    code, prog.id, prog.company_id, auth.uid(), p_name, p_phone, nullif(p_email,''),
    greatest(p_adults,1), coalesce(p_children,0), p_date, nullif(p_notes,''), 'new',
    total, fee, total - fee,
    case when mk.id is null then null else mk.code end, mcut,
    prog.price, coalesce(prog.child_price,0), prog.valid_until, prog.title, prog.title_en)
  returning * into row;
  return row;
end $$;

grant execute on function public.book_program(uuid, text, text, text, int, int, date, text, text) to anon, authenticated;

create or replace function public.public_booking(p_code text)
returns table (code text, program_id uuid, program_title text, program_title_en text, company_id uuid,
               company_name text, customer_name text, phone text, adults int, children int,
               travel_date date, status text, total numeric, price_at_booking numeric,
               price_valid_until date, created_at timestamptz)
language sql security definer stable set search_path = public as $$
  select b.code, b.program_id, b.program_title, b.program_title_en, b.company_id,
         c.name, b.customer_name, b.phone, b.adults, b.children, b.travel_date, b.status,
         b.total, b.price_at_booking, b.price_valid_until, b.created_at
  from public.bookings b left join public.companies c on c.id = b.company_id
  where upper(b.code) = upper(p_code)
  limit 1;
$$;

grant execute on function public.public_booking(text) to anon, authenticated;
