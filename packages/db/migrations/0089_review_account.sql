-- GENERATED from packages/db/drizzle/0089_review_account.sql by scripts/sql-files.ts. Do not edit.
-- Apply in filename order. Safe to re-run: skipped if already recorded in public.rxorbit_migrations.
BEGIN;
SET LOCAL search_path = public, extensions;
CREATE TABLE IF NOT EXISTS public.rxorbit_migrations (name text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now());
ALTER TABLE public.rxorbit_migrations ENABLE ROW LEVEL SECURITY;
DO $rxorbit_migration$
BEGIN
  IF EXISTS (SELECT 1 FROM public.rxorbit_migrations WHERE name = '0089_review_account') THEN
    RAISE NOTICE 'skip 0089_review_account (already applied)';
    RETURN;
  END IF;
  EXECUTE $rxorbit_stmt$-- Play review logins. Default false, so every existing person stays a field account.
ALTER TABLE users ADD COLUMN IF NOT EXISTS review_account boolean DEFAULT false NOT NULL;$rxorbit_stmt$;
  INSERT INTO public.rxorbit_migrations (name) VALUES ('0089_review_account');
END
$rxorbit_migration$;
COMMIT;
