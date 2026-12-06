import { expect, test } from "@playwright/test";
import { validateListingForm, type ListingFormValues } from "../src/lib/admin/listing-form";
import { toListingRow } from "../src/lib/admin/listing-row";
import { lookupMessage } from "../src/lib/admin/lookup";
import { isUuid } from "../src/lib/admin/uuid";

// Plain-function tests: no browser, no sign-in, no database. All text is made-up test data.

const parcelValues: ListingFormValues = {
  kind: "parcel",
  title: "Quarter acre test parcel",
  summary: "A made-up quarter acre parcel used only in tests.",
  description: "This description is made up for the automated tests and describes no real land.",
  county: "Kajiado",
  town: "Kitengela",
  category: "residential",
  sizeAcres: "0.25",
  priceKes: "2500000",
  parcelStatus: "reserved",
};

function checked(values: ListingFormValues) {
  const result = validateListingForm(values);
  if (!result.ok) throw new Error(`Expected valid input: ${JSON.stringify(result.errors)}`);
  return result.listing;
}

test("a parcel row carries its numbers and is always a draft that is not sample data", () => {
  const row = toListingRow(checked(parcelValues), "quarter-acre-test-parcel");
  expect(row).toEqual({
    slug: "quarter-acre-test-parcel",
    kind: "parcel",
    title: "Quarter acre test parcel",
    summary: "A made-up quarter acre parcel used only in tests.",
    description: "This description is made up for the automated tests and describes no real land.",
    county: "Kajiado",
    town: "Kitengela",
    category: "residential",
    size_acres: 0.25,
    price_kes: 2500000,
    parcel_status: "reserved",
    publication_status: "draft",
    is_sample: false,
  });
});

test("a development row has empty size, price and status, as the database requires", () => {
  const row = toListingRow(
    checked({ ...parcelValues, kind: "development", title: "Test development", sizeAcres: "", priceKes: "", parcelStatus: "" }),
    "test-development",
  );
  expect(row.kind).toBe("development");
  expect(row.size_acres).toBeNull();
  expect(row.price_kes).toBeNull();
  expect(row.parcel_status).toBeNull();
  expect(row.publication_status).toBe("draft");
  expect(row.is_sample).toBe(false);
});

test("a row never contains fields the form could have forged", () => {
  const row = toListingRow(checked(parcelValues), "x");
  expect(Object.keys(row).sort()).toEqual(
    [
      "category", "county", "description", "is_sample", "kind", "parcel_status", "price_kes",
      "publication_status", "size_acres", "slug", "summary", "title", "town",
    ].sort(),
  );
});

test("lookupMessage returns real messages and ignores inherited names", () => {
  const table = { created: "Saved.", published: "Published." };
  expect(lookupMessage(table, "created")).toBe("Saved.");
  expect(lookupMessage(table, "published")).toBe("Published.");
  for (const key of ["__proto__", "constructor", "toString", "hasOwnProperty", "valueOf", "missing", "", "Created"]) {
    expect(lookupMessage(table, key), `key "${key}"`).toBeUndefined();
  }
});

test("lookupMessage ignores values that are not a single string", () => {
  const table = { created: "Saved." };
  expect(lookupMessage(table, undefined)).toBeUndefined();
  expect(lookupMessage(table, ["created", "created"])).toBeUndefined();
  expect(lookupMessage(table, 5)).toBeUndefined();
});

test("isUuid accepts hexadecimal UUIDs in either case and rejects malformed values", () => {
  const valid = "a1b2c3d4-e5f6-4a1b-8c2d-3e4f5a6b7c8d";
  expect(isUuid(valid)).toBe(true);
  expect(isUuid(valid.toUpperCase())).toBe(true);

  for (const invalid of ["", "1234", `${valid}x`, `g${valid.slice(1)}`]) {
    expect(isUuid(invalid)).toBe(false);
  }
});
