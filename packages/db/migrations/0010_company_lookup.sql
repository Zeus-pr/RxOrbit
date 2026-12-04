-- GENERATED from packages/db/drizzle/0010_company_lookup.sql by scripts/sql-files.ts. Do not edit.
-- Apply in filename order. Safe to re-run: skipped if already recorded in public.rxorbit_migrations.
BEGIN;
SET LOCAL search_path = public, extensions;
CREATE TABLE IF NOT EXISTS public.rxorbit_migrations (name text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now());
ALTER TABLE public.rxorbit_migrations ENABLE ROW LEVEL SECURITY;
DO $rxorbit_migration$
BEGIN
  IF EXISTS (SELECT 1 FROM public.rxorbit_migrations WHERE name = '0010_company_lookup') THEN
    RAISE NOTICE 'skip 0010_company_lookup (already applied)';
    RETURN;
  END IF;
  EXECUTE $rxorbit_stmt$-- Provisioning helper for the app role: resolve a company id from its slug (no other columns exposed).
-- Used by `pnpm -F @rxorbit/api admin:create-first --company <slug>`, which runs as rxorbit_app.
CREATE OR REPLACE FUNCTION company_id_by_slug(p_slug text)
RETURNS uuid LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT id FROM companies WHERE slug = lower(p_slug) AND deleted_at IS NULL LIMIT 1
$$;$rxorbit_stmt$;
  EXECUTE $rxorbit_stmt$REVOKE ALL ON FUNCTION company_id_by_slug(text) FROM PUBLIC;$rxorbit_stmt$;
  EXECUTE $rxorbit_stmt$GRANT EXECUTE ON FUNCTION company_id_by_slug(text) TO rxorbit_app;$rxorbit_stmt$;
  EXECUTE $rxorbit_stmt$DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'anon') THEN
    REVOKE ALL ON FUNCTION company_id_by_slug(text) FROM anon;
  END IF;
  IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'authenticated') THEN
    REVOKE ALL ON FUNCTION company_id_by_slug(text) FROM authenticated;
  END IF;
END $$;$rxorbit_stmt$;
  INSERT INTO public.rxorbit_migrations (name) VALUES ('0010_company_lookup');
END
$rxorbit_migration$;
COMMIT;
