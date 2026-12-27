-- marketer sees only their own referrals and their own cut (never prices)
create or replace function public.marketer_stats()
returns json language sql security definer stable set search_path = public as $$
  with me as (select code from public.marketers where user_id = auth.uid() and status = 'active' limit 1)
  select json_build_object(
    'count', (select count(*) from public.bookings b, me where b.marketer_code = me.code),
    'earned', (select coalesce(sum(b.marketer_cut), 0) from public.bookings b, me where b.marketer_code = me.code),
    'rows', (select coalesce(json_agg(json_build_object('code', b.code, 'title', b.program_title,
                       'date', b.travel_date, 'status', b.status, 'cut', b.marketer_cut) order by b.created_at desc), '[]'::json)
             from public.bookings b, me where b.marketer_code = me.code));
$$;
grant execute on function public.marketer_stats() to authenticated;
