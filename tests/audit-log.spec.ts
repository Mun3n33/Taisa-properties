import { expect, test } from "@playwright/test";
import {
  AUDIT_ACTION_LABELS,
  AUDIT_TABLE_LABELS,
  auditEntryWhatLabel,
  auditPageHref,
  formatAuditActor,
  formatAuditValue,
  parseAuditActionFilter,
  parseAuditPage,
  parseAuditTableFilter,
  removedListingTitles,
  shortAuditId,
} from "../src/lib/admin/audit-log";
import { formatDateTime } from "../src/lib/format";

test("audit table and action codes have readable labels", () => {
  expect(AUDIT_TABLE_LABELS).toEqual({ land_listings: "Listing", development_plots: "Plot" });
  expect(AUDIT_ACTION_LABELS).toEqual({ insert: "Added", update: "Changed", delete: "Removed" });
});

test("archive and unarchive status changes have specific audit labels", () => {
  const entry = {
    tableName: "land_listings" as const,
    action: "update" as const,
    changedFields: ["publication_status"],
    oldValues: { publication_status: "draft" },
    newValues: { publication_status: "archived" },
  };
  expect(auditEntryWhatLabel(entry)).toBe("Archived Listing");
  expect(
    auditEntryWhatLabel({
      ...entry,
      oldValues: { publication_status: "published" },
    }),
  ).toBe("Archived Listing");
  expect(
    auditEntryWhatLabel({
      ...entry,
      oldValues: { publication_status: "archived" },
      newValues: { publication_status: "draft" },
    }),
  ).toBe("Unarchived Listing");
  expect(
    auditEntryWhatLabel({
      ...entry,
      oldValues: { publication_status: "published" },
      newValues: { publication_status: "draft" },
    }),
  ).toBe("Changed Listing");
});

test("removed listing titles use audit snapshots and keep the first valid title per id", () => {
  const titles = removedListingTitles([
    { record_id: "listing-1", old_values: { title: "ZZ test parcel" } },
    { record_id: "missing", old_values: null },
    { record_id: "not-string", old_values: { title: 42 } },
    { record_id: "empty", old_values: { title: "  " } },
    { record_id: "listing-1", old_values: { title: "Different later title" } },
    { record_id: "missing-property" },
  ]);

  expect(titles).toEqual(new Map([["listing-1", "ZZ test parcel (removed)"]]));
});

test("audit pagination links set the page and preserve valid filters", () => {
  expect(auditPageHref(1, "all", "all")).toBe("/admin/audit");
  expect(auditPageHref(2, "land_listings", "update")).toBe(
    "/admin/audit?table=land_listings&action=update&page=2",
  );
  expect(auditPageHref(1, "development_plots", "all")).toBe("/admin/audit?table=development_plots");
});

test("audit page parsing accepts positive whole numbers and defaults invalid values to page one", () => {
  expect(parseAuditPage(undefined)).toBe(1);
  expect(parseAuditPage("3")).toBe(3);
  expect(parseAuditPage(["3", "2"])).toBe(3);

  for (const value of ["0", "-1", "abc", "1.5", "999999999999999999999999999999"]) {
    expect(parseAuditPage(value), `page "${value}"`).toBe(1);
  }
});

test("audit filters accept allow-listed values and ignore everything else", () => {
  expect(parseAuditTableFilter("land_listings")).toBe("land_listings");
  expect(parseAuditTableFilter("development_plots")).toBe("development_plots");
  expect(parseAuditActionFilter("insert")).toBe("insert");
  expect(parseAuditActionFilter("update")).toBe("update");
  expect(parseAuditActionFilter("delete")).toBe("delete");

  for (const value of ["evil", "__proto__", "constructor", "<script>", ["land_listings"]]) {
    expect(parseAuditTableFilter(value)).toBe("all");
  }
  for (const value of ["evil", "__proto__", "constructor", "<script>", ["insert"]]) {
    expect(parseAuditActionFilter(value)).toBe("all");
  }
});

test("audit values remain plain text and format JSON values", () => {
  const multiline = "first line\r\nsecond line";
  expect(formatAuditValue(multiline)).toBe(multiline);
  expect(formatAuditValue(null)).toBe("(empty)");
  expect(formatAuditValue(true)).toBe("true");
  expect(formatAuditValue(42)).toBe("42");
  expect(formatAuditValue({ status: "draft" })).toBe('{"status":"draft"}');
  expect(formatAuditValue(["draft", "published"])).toBe('["draft","published"]');
});

test("audit actor descriptions use short ids and explain external changes", () => {
  expect(shortAuditId("12345678-90ab-cdef")).toBe("12345678");
  expect(formatAuditActor("12345678-90ab-cdef", "super_admin")).toBe("Super admin user 12345678");
  expect(formatAuditActor(null, null)).toBe("Outside the website (for example the Supabase dashboard)");
});

test("date and time formatting uses the expected Nairobi year and hour", () => {
  const formatted = formatDateTime("2026-12-02T00:00:00.000Z");
  expect(formatted).toContain("2026");
  expect(formatted).toMatch(/\b0?3:00\b/);
});
