// Checks that the public (anon) role can only read published listings.
// Run with: node scripts/verify-supabase.mjs
// It reads .env.local, prints PASS or FAIL for each check, and never prints a key.
import { createClient } from "@supabase/supabase-js";

try {
  process.loadEnvFile(".env.local");
} catch {
  // No .env.local: fall back to variables already set in the shell.
}

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
if (!url || !key) {
  console.error("FAIL  NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY is missing from .env.local");
  process.exit(1);
}

const supabase = createClient(url, key, { auth: { persistSession: false } });
let failures = 0;

function check(name, passed, detail = "") {
  console.log(`${passed ? "PASS" : "FAIL"}  ${name}${detail ? ` (${detail})` : ""}`);
  if (!passed) failures++;
}

// Real listings added in the admin area are allowed, so the exact-count check looks
// only at sample rows. The visibility checks below still look at every row.
const listings = await supabase.from("land_listings").select("slug, publication_status, is_sample");
const sampleRows = listings.data?.filter((row) => row.is_sample) ?? [];
check(
  "public can read the published sample listings",
  !listings.error && sampleRows.length === 6,
  listings.error?.message ?? `${sampleRows.length} sample rows, ${listings.data?.length} rows in total`,
);

const plots = await supabase.from("development_plots").select("plot_number");
check("public can read plots of published listings", !plots.error && plots.data.length === 11, plots.error?.message ?? `${plots.data?.length} rows`);

// Staff profiles must be invisible to the public. If this table is missing, the CR-10 SQL has not been run.
const profiles = await supabase.from("profiles").select("id");
const profilesDenied =
  profiles.error !== null && (profiles.error.code === "42501" || /permission denied/i.test(profiles.error.message));
const profilesEmpty = profiles.error === null && profiles.data.length === 0;
check(
  "public cannot read staff profiles",
  profilesDenied || profilesEmpty,
  profiles.error?.message ?? `${profiles.data?.length} rows visible`,
);

// The audit log must be invisible and read-only for the public. If this table is missing,
// the CR-12a SQL has not been run, and this check fails on purpose.
const auditRead = await supabase.from("audit_logs").select("id");
const auditReadDenied =
  auditRead.error !== null && (auditRead.error.code === "42501" || /permission denied/i.test(auditRead.error.message));
const auditReadEmpty = auditRead.error === null && auditRead.data.length === 0;
check(
  "public cannot read the audit log",
  auditReadDenied || auditReadEmpty,
  auditRead.error?.message ?? `${auditRead.data?.length} rows visible`,
);

const auditWrite = await supabase
  .from("audit_logs")
  .insert({ table_name: "x", record_id: "00000000-0000-0000-0000-000000000000", action: "insert" });
check("public cannot write to the audit log", auditWrite.error !== null, auditWrite.error?.message ?? "insert was allowed");

const insert = await supabase.from("land_listings").insert({
  slug: "should-not-exist", kind: "parcel", title: "x", summary: "x", description: "x",
  county: "x", town: "x", category: "residential", size_acres: 1, price_kes: 1, parcel_status: "available",
});
check("public cannot insert listings", insert.error !== null, insert.error?.message ?? "insert was allowed");

const update = await supabase.from("land_listings").update({ title: "hacked" }).eq("slug", "sample-parcel-1").select();
check("public cannot update listings", update.error !== null || (update.data?.length ?? 0) === 0);

const remove = await supabase.from("land_listings").delete().eq("slug", "sample-parcel-1").select();
check("public cannot delete listings", remove.error !== null || (remove.data?.length ?? 0) === 0);

const unchanged = await supabase.from("land_listings").select("title").eq("slug", "sample-parcel-1").single();
check("data is unchanged", unchanged.data?.title === "Sample Parcel 1");

console.log(failures === 0 ? "ALL PASS" : `${failures} FAILED`);
process.exit(failures === 0 ? 0 : 1);
