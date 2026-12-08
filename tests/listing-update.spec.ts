import { expect, test } from "@playwright/test";
import {
  listingHasChanges,
  rowToFormValues,
  toListingUpdate,
} from "../src/lib/admin/listing-edit";
import type { AdminListingForEdit } from "../src/lib/admin/listings";
import { validateListingForm, type ListingFormValues, type NewListing } from "../src/lib/admin/listing-form";

const parcelRow: AdminListingForEdit = {
  id: "a1b2c3d4-e5f6-4a1b-8c2d-3e4f5a6b7c8d",
  kind: "parcel",
  slug: "test-parcel",
  title: "Test parcel",
  summary: "A test parcel summary.",
  description: "A test parcel description\nwith enough characters.",
  county: "Kajiado",
  town: "Kitengela",
  category: "residential",
  size_acres: "2.5",
  price_kes: "2500000",
  parcel_status: "available",
  publication_status: "draft",
  is_sample: false,
  updated_at: "2026-12-01T10:00:00.123456+00:00",
};

const developmentRow: AdminListingForEdit = {
  ...parcelRow,
  kind: "development",
  slug: "test-development",
  title: "Test development",
  size_acres: null,
  price_kes: null,
  parcel_status: null,
};

const parcelForm: ListingFormValues = {
  kind: "parcel",
  title: parcelRow.title,
  summary: parcelRow.summary,
  description: parcelRow.description,
  county: parcelRow.county,
  town: parcelRow.town,
  category: parcelRow.category,
  sizeAcres: "2.5",
  priceKes: "2500000",
  parcelStatus: "available",
};

function checked(values: ListingFormValues): NewListing {
  const result = validateListingForm(values);
  if (!result.ok) throw new Error(`Expected valid input: ${JSON.stringify(result.errors)}`);
  return result.listing;
}

test("rowToFormValues prefills parcel fields and normalizes number strings", () => {
  expect(rowToFormValues(parcelRow)).toEqual(parcelForm);
  expect(rowToFormValues({ ...parcelRow, size_acres: 2.5, price_kes: 2500000 })).toEqual(parcelForm);
});

test("rowToFormValues gives developments the empty parcel defaults", () => {
  expect(rowToFormValues(developmentRow)).toEqual({
    ...parcelForm,
    kind: "development",
    title: "Test development",
    sizeAcres: "",
    priceKes: "",
    parcelStatus: "available",
  });
});

test("parcel update contains only the permitted common and parcel columns", () => {
  expect(Object.keys(toListingUpdate(checked(parcelForm))).sort()).toEqual(
    ["title", "summary", "description", "county", "town", "category", "size_acres", "price_kes", "parcel_status"].sort(),
  );
  expect(toListingUpdate(checked(parcelForm))).toEqual({
    title: parcelRow.title,
    summary: parcelRow.summary,
    description: parcelRow.description,
    county: parcelRow.county,
    town: parcelRow.town,
    category: parcelRow.category,
    size_acres: 2.5,
    price_kes: 2500000,
    parcel_status: "available",
  });
});

test("development update excludes parcel fields even if the form submitted them", () => {
  const listing = checked({ ...parcelForm, kind: "development", sizeAcres: "not-a-number", priceKes: "invalid" });
  const update = toListingUpdate(listing);
  expect(Object.keys(update).sort()).toEqual(["title", "summary", "description", "county", "town", "category"].sort());
  expect(update).not.toHaveProperty("size_acres");
  expect(update).not.toHaveProperty("price_kes");
  expect(update).not.toHaveProperty("parcel_status");
});

test("update payload never contains identity, slug, kind, publication, sample or timestamp columns", () => {
  const parcel = toListingUpdate(checked(parcelForm));
  const development = toListingUpdate(checked({ ...parcelForm, kind: "development" }));
  for (const payload of [parcel, development]) {
    for (const forbidden of ["id", "slug", "kind", "publication_status", "is_sample", "created_at", "updated_at"]) {
      expect(payload).not.toHaveProperty(forbidden);
    }
  }
});

test("identical values, normalized numbers, trimmed text and line endings are unchanged", () => {
  expect(listingHasChanges(parcelRow, checked(parcelForm))).toBe(false);
  expect(listingHasChanges(parcelRow, checked({ ...parcelForm, sizeAcres: "2.50" }))).toBe(false);
  expect(
    listingHasChanges(
      parcelRow,
      checked({
        ...parcelForm,
        title: `  ${parcelForm.title}  `,
        description: parcelForm.description.replace(/\n/g, "\r\n"),
      }),
    ),
  ).toBe(false);
});

test("each editable parcel field is detected as a change", () => {
  const changes: Partial<Record<keyof ListingFormValues, string>> = {
    title: "Changed parcel",
    summary: "A changed test parcel summary.",
    description: "A changed test parcel description with enough characters.",
    county: "Nakuru",
    town: "Naivasha",
    category: "agricultural",
    sizeAcres: "3.5",
    priceKes: "3500000",
    parcelStatus: "reserved",
  };

  for (const [field, value] of Object.entries(changes)) {
    expect(listingHasChanges(parcelRow, checked({ ...parcelForm, [field]: value })), field).toBe(true);
  }
});

test("stored type overrides a forged form kind before validation", () => {
  const values = { ...rowToFormValues(developmentRow), kind: "parcel" };
  const listing = checked({ ...values, kind: developmentRow.kind });
  expect(listing.kind).toBe("development");
  expect(toListingUpdate(listing)).not.toHaveProperty("size_acres");
});
