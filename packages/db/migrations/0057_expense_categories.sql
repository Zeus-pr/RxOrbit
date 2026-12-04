-- GENERATED from packages/db/drizzle/0057_expense_categories.sql by scripts/sql-files.ts. Do not edit.
-- Apply in filename order. Safe to re-run: skipped if already recorded in public.rxorbit_migrations.
BEGIN;
SET LOCAL search_path = public, extensions;
CREATE TABLE IF NOT EXISTS public.rxorbit_migrations (name text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now());
ALTER TABLE public.rxorbit_migrations ENABLE ROW LEVEL SECURITY;
DO $rxorbit_migration$
BEGIN
  IF EXISTS (SELECT 1 FROM public.rxorbit_migrations WHERE name = '0057_expense_categories') THEN
    RAISE NOTICE 'skip 0057_expense_categories (already applied)';
    RETURN;
  END IF;
  EXECUTE $rxorbit_stmt$-- Expense categories widened for the monthly statement: courier, mobile, team_meeting,
-- additional_ta_da. Additive and re-runnable (the check is dropped and re-added).
ALTER TABLE "expense_lines" DROP CONSTRAINT IF EXISTS "expense_lines_category_ck";$rxorbit_stmt$;
  EXECUTE $rxorbit_stmt$ALTER TABLE "expense_lines" ADD CONSTRAINT "expense_lines_category_ck" CHECK ("category" IN ('travel', 'hotel', 'food', 'mileage', 'allowance', 'courier', 'mobile', 'team_meeting', 'additional_ta_da', 'other'));$rxorbit_stmt$;
  INSERT INTO public.rxorbit_migrations (name) VALUES ('0057_expense_categories');
END
$rxorbit_migration$;
COMMIT;
