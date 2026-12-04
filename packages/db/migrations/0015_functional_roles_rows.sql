-- GENERATED from packages/db/drizzle/0015_functional_roles_rows.sql by scripts/sql-files.ts. Do not edit.
-- Apply in filename order. Safe to re-run: skipped if already recorded in public.rxorbit_migrations.
BEGIN;
SET LOCAL search_path = public, extensions;
CREATE TABLE IF NOT EXISTS public.rxorbit_migrations (name text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now());
ALTER TABLE public.rxorbit_migrations ENABLE ROW LEVEL SECURITY;
DO $rxorbit_migration$
BEGIN
  IF EXISTS (SELECT 1 FROM public.rxorbit_migrations WHERE name = '0015_functional_roles_rows') THEN
    RAISE NOTICE 'skip 0015_functional_roles_rows (already applied)';
    RETURN;
  END IF;
  EXECUTE $rxorbit_stmt$-- Role rows for distribution_head / accountant in every company (needs 0014 committed first).
-- No reporting line, no field/doctor data: domain permission only. Existing rows are left as edited.
INSERT INTO roles (id, company_id, key, name, rank, permissions)
SELECT gen_random_uuid(), c.id, v.key::role_key, v.name, 0, v.perms
FROM companies c
CROSS JOIN (VALUES
  ('distribution_head', 'Distribution Head', ARRAY['me:read','roles:read','territories:read','sales:read']::text[]),
  ('accountant', 'Accountant', ARRAY['me:read','roles:read','territories:read','finance:read']::text[])
) AS v(key, name, perms)
ON CONFLICT (company_id, key) DO NOTHING;$rxorbit_stmt$;
  INSERT INTO public.rxorbit_migrations (name) VALUES ('0015_functional_roles_rows');
END
$rxorbit_migration$;
COMMIT;
