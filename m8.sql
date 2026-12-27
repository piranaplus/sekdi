-- price_alerts: let a visitor leave a request (no prices are stored from the platform side)
do $$
declare r record;
begin
  for r in select policyname from pg_policies where schemaname = 'public' and tablename = 'price_alerts' loop
    execute format('drop policy if exists %I on public.price_alerts', r.policyname);
  end loop;
end $$;
alter table public.price_alerts enable row level security;
create policy price_alerts_insert on public.price_alerts for insert to anon, authenticated with check (true);
create policy price_alerts_read on public.price_alerts for select to authenticated using (public.is_admin());
grant insert on public.price_alerts to anon, authenticated;
grant select on public.price_alerts to authenticated;
