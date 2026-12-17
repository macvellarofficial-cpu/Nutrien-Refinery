-- Nutrien Refinery PostgreSQL Production Schema (Hostinger VPS / Node.js)
-- Apply via: psql "$DB" -f drizzle/0001_init.sql  OR  npm run db:push

CREATE TABLE IF NOT EXISTS "user_profiles" (
  "id" SERIAL PRIMARY KEY,
  "uid" TEXT NOT NULL UNIQUE,
  "email" TEXT NOT NULL,
  "display_name" TEXT NOT NULL,
  "company_name" TEXT,
  "phone" TEXT,
  "country" TEXT,
  "role" TEXT NOT NULL DEFAULT 'client',
  "created_at" TIMESTAMP NOT NULL DEFAULT NOW(),
  "updated_at" TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS "kyc_submissions" (
  "id" SERIAL PRIMARY KEY,
  "uid" TEXT NOT NULL UNIQUE,
  "email" TEXT NOT NULL,
  "full_name" TEXT NOT NULL,
  "company_name" TEXT NOT NULL,
  "registration_number" TEXT NOT NULL,
  "country" TEXT NOT NULL,
  "id_type" TEXT NOT NULL,
  "id_number" TEXT NOT NULL,
  "id_document_name" TEXT NOT NULL,
  "company_doc_name" TEXT NOT NULL,
  "source_of_funds" TEXT NOT NULL,
  "status" TEXT NOT NULL DEFAULT 'submitted',
  "reviewer_note" TEXT,
  "created_at" TIMESTAMP NOT NULL DEFAULT NOW(),
  "updated_at" TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS "slot_bookings" (
  "id" SERIAL PRIMARY KEY,
  "booking_ref" TEXT NOT NULL UNIQUE,
  "invoice_number" TEXT NOT NULL UNIQUE,
  "slot_key" TEXT NOT NULL UNIQUE,
  "slot_date" TEXT NOT NULL,
  "slot_time" TEXT NOT NULL,
  "service_category" TEXT NOT NULL,
  "service_type" TEXT NOT NULL,
  "material_type" TEXT NOT NULL,
  "estimated_weight_grams" INTEGER NOT NULL,
  "client_name" TEXT NOT NULL,
  "company_name" TEXT,
  "id_or_reg_no" TEXT NOT NULL,
  "client_email" TEXT NOT NULL,
  "client_phone" TEXT NOT NULL,
  "service_fee_usd" NUMERIC(12, 2) NOT NULL,
  "handling_fee_usd" NUMERIC(12, 2) NOT NULL,
  "total_usd" NUMERIC(12, 2) NOT NULL,
  "ugx_equivalent" INTEGER NOT NULL,
  "notes" TEXT,
  "owner_uid" TEXT NOT NULL DEFAULT 'guest',
  "routed_to_email" TEXT NOT NULL DEFAULT 'info@nutrienrefinery.com',
  "status" TEXT NOT NULL DEFAULT 'confirmed',
  "created_at" TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS "idx_slot_bookings_date" ON "slot_bookings" ("slot_date");
CREATE INDEX IF NOT EXISTS "idx_slot_bookings_owner" ON "slot_bookings" ("owner_uid");

CREATE TABLE IF NOT EXISTS "inquiries" (
  "id" SERIAL PRIMARY KEY,
  "ref_code" TEXT NOT NULL UNIQUE,
  "inquiry_type" TEXT NOT NULL,
  "full_name" TEXT NOT NULL,
  "company_name" TEXT,
  "email" TEXT NOT NULL,
  "phone" TEXT NOT NULL,
  "country" TEXT,
  "service_or_tier" TEXT,
  "estimated_volume" TEXT,
  "message" TEXT NOT NULL,
  "owner_uid" TEXT NOT NULL DEFAULT 'guest',
  "routed_to_email" TEXT NOT NULL DEFAULT 'info@nutrienrefinery.com',
  "status" TEXT NOT NULL DEFAULT 'new',
  "created_at" TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS "idx_inquiries_status" ON "inquiries" ("status", "created_at" DESC);

CREATE TABLE IF NOT EXISTS "assay_records" (
  "id" SERIAL PRIMARY KEY,
  "tx_ref" TEXT NOT NULL UNIQUE,
  "owner_uid" TEXT NOT NULL,
  "owner_email" TEXT NOT NULL,
  "client_name" TEXT NOT NULL,
  "dta_tier" TEXT NOT NULL DEFAULT 'Gold',
  "current_stage" INTEGER NOT NULL DEFAULT 1,
  "material_type" TEXT NOT NULL,
  "gross_weight_grams" NUMERIC(12, 2) NOT NULL,
  "refined_weight_grams" NUMERIC(12, 2),
  "assay_fineness" TEXT,
  "assay_report_ref" TEXT,
  "export_doc_ref" TEXT,
  "status" TEXT NOT NULL DEFAULT 'active',
  "notes" TEXT,
  "created_at" TIMESTAMP NOT NULL DEFAULT NOW(),
  "updated_at" TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS "idx_assay_records_owner" ON "assay_records" ("owner_uid", "updated_at" DESC);
