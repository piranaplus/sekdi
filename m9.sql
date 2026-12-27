select policyname, roles::text, cmd, qual, with_check from pg_policies where schemaname='public' and tablename='price_alerts';
