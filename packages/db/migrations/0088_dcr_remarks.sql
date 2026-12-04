-- GENERATED from packages/db/drizzle/0088_dcr_remarks.sql by scripts/sql-files.ts. Do not edit.
-- Apply in filename order. Safe to re-run: skipped if already recorded in public.rxorbit_migrations.
BEGIN;
SET LOCAL search_path = public, extensions;
CREATE TABLE IF NOT EXISTS public.rxorbit_migrations (name text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now());
ALTER TABLE public.rxorbit_migrations ENABLE ROW LEVEL SECURITY;
DO $rxorbit_migration$
BEGIN
  IF EXISTS (SELECT 1 FROM public.rxorbit_migrations WHERE name = '0088_dcr_remarks') THEN
    RAISE NOTICE 'skip 0088_dcr_remarks (already applied)';
    RETURN;
  END IF;
  EXECUTE $rxorbit_stmt$-- Day remarks on a DCR. Separate from the remarks stored on each visit.
ALTER TABLE dcrs ADD COLUMN IF NOT EXISTS remarks text;$rxorbit_stmt$;
  INSERT INTO public.rxorbit_migrations (name) VALUES ('0088_dcr_remarks');
END
$rxorbit_migration$;
COMMIT;
