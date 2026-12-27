alter table public.bookings add column if not exists terms_accepted_at timestamptz not null default now();
