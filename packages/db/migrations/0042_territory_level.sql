-- GENERATED from packages/db/drizzle/0042_territory_level.sql by scripts/sql-files.ts. Do not edit.
-- Apply in filename order. Safe to re-run: skipped if already recorded in public.rxorbit_migrations.
BEGIN;
SET LOCAL search_path = public, extensions;
CREATE TABLE IF NOT EXISTS public.rxorbit_migrations (name text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now());
ALTER TABLE public.rxorbit_migrations ENABLE ROW LEVEL SECURITY;
DO $rxorbit_migration$
BEGIN
  IF EXISTS (SELECT 1 FROM public.rxorbit_migrations WHERE name = '0042_territory_level') THEN
    RAISE NOTICE 'skip 0042_territory_level (already applied)';
    RETURN;
  END IF;
  EXECUTE $rxorbit_stmt$-- Territory = a unit under an HQ (docs/TERRITORY-MODEL.md). Additive only; nothing is moved or deleted.
-- New level 'territory' (last in enum order, so it is lower than 'headquarter'); the value is not
-- used in this transaction (Postgres forbids that), so the index predicate uses territory_key only.
-- doctors/chemists/stockists.territory_id keeps meaning "HQ"; the new local_territory_id is the
-- territory under that HQ. Free-text source columns doctors/chemists.city are raw import data and
-- keep their names.
ALTER TYPE territory_level ADD VALUE IF NOT EXISTS 'territory';$rxorbit_stmt$;
  EXECUTE $rxorbit_stmt$-- Normalised territory key: lower case, every run of non [a-z0-9] -> one space, trimmed; blank -> null.
-- Spelling variants (Bardhaman vs Uptown) are NOT merged here; the backfill report lists them.
CREATE OR REPLACE FUNCTION rxorbit_territory_key(raw text) RETURNS text
  LANGUAGE sql IMMUTABLE PARALLEL SAFE SET search_path = pg_catalog
  AS $fn$ SELECT nullif(btrim(regexp_replace(lower(coalesce(raw, '')), '[^a-z0-9]+', ' ', 'g')), '') $fn$;$rxorbit_stmt$;
  EXECUTE $rxorbit_stmt$ALTER TABLE territories ADD COLUMN IF NOT EXISTS territory_key text;$rxorbit_stmt$;
  EXECUTE $rxorbit_stmt$-- Business key: one live territory per company + HQ (parent) + normalised name.
CREATE UNIQUE INDEX IF NOT EXISTS territories_hq_territory_key_uq ON territories (company_id, parent_id, territory_key)
  WHERE territory_key IS NOT NULL AND deleted_at IS NULL;$rxorbit_stmt$;
  EXECUTE $rxorbit_stmt$ALTER TABLE doctors ADD COLUMN IF NOT EXISTS local_territory_id uuid REFERENCES territories(id);$rxorbit_stmt$;
  EXECUTE $rxorbit_stmt$ALTER TABLE chemists ADD COLUMN IF NOT EXISTS local_territory_id uuid REFERENCES territories(id);$rxorbit_stmt$;
  EXECUTE $rxorbit_stmt$ALTER TABLE stockists ADD COLUMN IF NOT EXISTS local_territory_id uuid REFERENCES territories(id);$rxorbit_stmt$;
  EXECUTE $rxorbit_stmt$CREATE INDEX IF NOT EXISTS doctors_local_territory_idx ON doctors (company_id, local_territory_id);$rxorbit_stmt$;
  EXECUTE $rxorbit_stmt$CREATE INDEX IF NOT EXISTS chemists_local_territory_idx ON chemists (company_id, local_territory_id);$rxorbit_stmt$;
  EXECUTE $rxorbit_stmt$CREATE INDEX IF NOT EXISTS stockists_local_territory_idx ON stockists (company_id, local_territory_id);$rxorbit_stmt$;
  INSERT INTO public.rxorbit_migrations (name) VALUES ('0042_territory_level');
END
$rxorbit_migration$;
COMMIT;
