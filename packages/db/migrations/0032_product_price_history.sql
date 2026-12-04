-- GENERATED from packages/db/drizzle/0032_product_price_history.sql by scripts/sql-files.ts. Do not edit.
-- Apply in filename order. Safe to re-run: skipped if already recorded in public.rxorbit_migrations.
BEGIN;
SET LOCAL search_path = public, extensions;
CREATE TABLE IF NOT EXISTS public.rxorbit_migrations (name text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now());
ALTER TABLE public.rxorbit_migrations ENABLE ROW LEVEL SECURITY;
DO $rxorbit_migration$
BEGIN
  IF EXISTS (SELECT 1 FROM public.rxorbit_migrations WHERE name = '0032_product_price_history') THEN
    RAISE NOTICE 'skip 0032_product_price_history (already applied)';
    RETURN;
  END IF;
  EXECUTE $rxorbit_stmt$CREATE TABLE IF NOT EXISTS "product_price_history" (
	"id" uuid PRIMARY KEY NOT NULL,
	"company_id" uuid NOT NULL,
	"product_id" uuid NOT NULL,
	"old_mrp" numeric(12, 2),
	"old_ptr" numeric(12, 2),
	"old_pts" numeric(12, 2),
	"new_mrp" numeric(12, 2),
	"new_ptr" numeric(12, 2),
	"new_pts" numeric(12, 2),
	"source" text NOT NULL,
	"bulk_id" uuid,
	"changed_by" uuid NOT NULL,
	"changed_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "product_price_history_source_ck" CHECK ("product_price_history"."source" in ('single','bulk','masters'))
);$rxorbit_stmt$;
  EXECUTE $rxorbit_stmt$DO $$ BEGIN ALTER TABLE "product_price_history" ADD CONSTRAINT "product_price_history_company_id_companies_id_fk" FOREIGN KEY ("company_id") REFERENCES "public"."companies"("id") ON DELETE no action ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;$rxorbit_stmt$;
  EXECUTE $rxorbit_stmt$DO $$ BEGIN ALTER TABLE "product_price_history" ADD CONSTRAINT "product_price_history_product_id_products_id_fk" FOREIGN KEY ("product_id") REFERENCES "public"."products"("id") ON DELETE no action ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;$rxorbit_stmt$;
  EXECUTE $rxorbit_stmt$DO $$ BEGIN ALTER TABLE "product_price_history" ADD CONSTRAINT "product_price_history_changed_by_users_id_fk" FOREIGN KEY ("changed_by") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;$rxorbit_stmt$;
  EXECUTE $rxorbit_stmt$CREATE INDEX IF NOT EXISTS "product_price_history_product_idx" ON "product_price_history" USING btree ("company_id","product_id","changed_at");$rxorbit_stmt$;
  EXECUTE $rxorbit_stmt$ALTER TABLE product_price_history ENABLE ROW LEVEL SECURITY;$rxorbit_stmt$;
  EXECUTE $rxorbit_stmt$ALTER TABLE product_price_history FORCE ROW LEVEL SECURITY;$rxorbit_stmt$;
  EXECUTE $rxorbit_stmt$DROP POLICY IF EXISTS tenant_isolation ON product_price_history;$rxorbit_stmt$;
  EXECUTE $rxorbit_stmt$CREATE POLICY tenant_isolation ON product_price_history TO rxorbit_app USING (company_id = app_company_id()) WITH CHECK (company_id = app_company_id());$rxorbit_stmt$;
  EXECUTE $rxorbit_stmt$-- Append-only evidence: insert + read only (same trigger function as audit_log / geo_captures).
DROP TRIGGER IF EXISTS product_price_history_no_update ON product_price_history;$rxorbit_stmt$;
  EXECUTE $rxorbit_stmt$CREATE TRIGGER product_price_history_no_update BEFORE UPDATE OR DELETE ON product_price_history FOR EACH ROW EXECUTE FUNCTION forbid_audit_mutation();$rxorbit_stmt$;
  EXECUTE $rxorbit_stmt$DROP TRIGGER IF EXISTS product_price_history_no_truncate ON product_price_history;$rxorbit_stmt$;
  EXECUTE $rxorbit_stmt$CREATE TRIGGER product_price_history_no_truncate BEFORE TRUNCATE ON product_price_history FOR EACH STATEMENT EXECUTE FUNCTION forbid_audit_mutation();$rxorbit_stmt$;
  EXECUTE $rxorbit_stmt$GRANT SELECT, INSERT ON product_price_history TO rxorbit_app;$rxorbit_stmt$;
  EXECUTE $rxorbit_stmt$DO $$ BEGIN
  IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'anon') THEN
    REVOKE ALL ON product_price_history FROM anon;
  END IF;
  IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'authenticated') THEN
    REVOKE ALL ON product_price_history FROM authenticated;
  END IF;
END $$;$rxorbit_stmt$;
  INSERT INTO public.rxorbit_migrations (name) VALUES ('0032_product_price_history');
END
$rxorbit_migration$;
COMMIT;
