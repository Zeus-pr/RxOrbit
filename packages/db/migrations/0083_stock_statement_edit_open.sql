-- GENERATED from packages/db/drizzle/0083_stock_statement_edit_open.sql by scripts/sql-files.ts. Do not edit.
-- Apply in filename order. Safe to re-run: skipped if already recorded in public.rxorbit_migrations.
BEGIN;
SET LOCAL search_path = public, extensions;
CREATE TABLE IF NOT EXISTS public.rxorbit_migrations (name text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now());
ALTER TABLE public.rxorbit_migrations ENABLE ROW LEVEL SECURITY;
DO $rxorbit_migration$
BEGIN
  IF EXISTS (SELECT 1 FROM public.rxorbit_migrations WHERE name = '0083_stock_statement_edit_open') THEN
    RAISE NOTICE 'skip 0083_stock_statement_edit_open (already applied)';
    RETURN;
  END IF;
  EXECUTE $rxorbit_stmt$ALTER TABLE "stock_statements" ADD COLUMN IF NOT EXISTS "edit_open" boolean DEFAULT false NOT NULL;$rxorbit_stmt$;
  INSERT INTO public.rxorbit_migrations (name) VALUES ('0083_stock_statement_edit_open');
END
$rxorbit_migration$;
COMMIT;
