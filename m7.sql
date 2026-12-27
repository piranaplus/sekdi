-- company commission: optional override, default comes from settings (25%)
alter table public.companies alter column commission drop not null;
alter table public.companies alter column commission drop default;
update public.companies set commission = null;
