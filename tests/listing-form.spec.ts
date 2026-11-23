import { expect, test } from "@playwright/test";
import {
  LIMITS,
  readListingFormValues,
  slugify,
  slugWithSuffix,
  validateListingForm,
  type ListingFormValues,
} from "../src/lib/admin/listing-form";

// These tests check plain functions, so they need no browser, no sign-in and no database.
// All the text below is made-up test data, not real inventory.

const validParcel: ListingFormValues = {
  kind: "parcel",
  title: "Quarter acre test parcel",
  summary: "A made-up quarter acre parcel used only in tests.",
  description: "This description is made up for the automated tests and describes no real land.",
  county: "Kajiado",
  town: "Kitengela",
  category: "residential",
  sizeAcres: "0.25",
  priceKes: "2500000",
  parcelStatus: "available",
};

const validDevelopment: ListingFormValues = {
  ...validParcel,
  kind: "development",
  title: "Test development",
  sizeAcres: "",
  priceKes: "",
  parcelStatus: "",
};

function mustBeValid(values: ListingFormValues) {
  const result = validateListingForm(values);
  if (!result.ok) throw new Error(`Expected valid input, got errors: ${JSON.stringify(result.errors)}`);
  return result.listing;
}

function mustFail(values: ListingFormValues) {
  const result = validateListingForm(values);
  if (result.ok) throw new Error("Expected validation errors, but the input was accepted");
  return result;
}

test("a valid parcel is accepted and its numbers are real numbers", () => {
  const listing = mustBeValid(validParcel);
  expect(listing).toMatchObject({
    kind: "parcel",
    title: "Quarter acre test parcel",
    category: "residential",
    sizeAcres: 0.25,
    priceKes: 2500000,
    parcelStatus: "available",
  });
});

test("text is trimmed before it is saved", () => {
  const listing = mustBeValid({ ...validParcel, title: "  Padded title  ", county: " Kajiado ", priceKes: " 2500000 " });
  expect(listing.title).toBe("Padded title");
  expect(listing.county).toBe("Kajiado");
  expect(listing).toMatchObject({ priceKes: 2500000 });
});

test("a valid development has no size, price or status", () => {
  const listing = mustBeValid(validDevelopment);
  expect(listing.kind).toBe("development");
  expect(listing).not.toHaveProperty("sizeAcres");
  expect(listing).not.toHaveProperty("priceKes");
  expect(listing).not.toHaveProperty("parcelStatus");
});

test("a development ignores parcel fields, even invalid ones", () => {
  const listing = mustBeValid({ ...validDevelopment, sizeAcres: "abc", priceKes: "-5", parcelStatus: "nonsense" });
  expect(listing).not.toHaveProperty("priceKes");
});

test("an empty form reports every required field and echoes the values back", () => {
  const empty: ListingFormValues = {
    kind: "parcel",
    title: "",
    summary: "",
    description: "",
    county: "",
    town: "",
    category: "",
    sizeAcres: "",
    priceKes: "",
    parcelStatus: "available",
  };
  const result = mustFail(empty);
  expect(Object.keys(result.errors).sort()).toEqual(
    ["category", "county", "description", "priceKes", "sizeAcres", "summary", "title", "town"].sort(),
  );
  expect(result.values).toEqual(empty);
});

test("sizes that are not positive plain decimals are rejected", () => {
  for (const bad of ["", "0", "0.000", "-1", "abc", "1e3", "1,000", "2.5555", ".5", "100000.001"]) {
    expect(mustFail({ ...validParcel, sizeAcres: bad }).errors.sizeAcres, `size "${bad}"`).toBeTruthy();
  }
  expect(mustBeValid({ ...validParcel, sizeAcres: "100000" })).toMatchObject({ sizeAcres: 100000 });
});

test("prices that are not whole positive numbers are rejected", () => {
  for (const bad of ["", "0", "-5", "12.5", "1e6", "abc", "1,000,000", "999999999999999999999", "100000000001"]) {
    expect(mustFail({ ...validParcel, priceKes: bad }).errors.priceKes, `price "${bad}"`).toBeTruthy();
  }
  expect(mustBeValid({ ...validParcel, priceKes: "100000000000" })).toMatchObject({ priceKes: 100000000000 });
});

test("unknown type, category and status values are rejected", () => {
  expect(mustFail({ ...validParcel, kind: "house" }).errors.kind).toBeTruthy();
  expect(mustFail({ ...validParcel, category: "industrial" }).errors.category).toBeTruthy();
  expect(mustFail({ ...validParcel, parcelStatus: "pending" }).errors.parcelStatus).toBeTruthy();
});

test("text length limits are enforced at both ends", () => {
  expect(mustFail({ ...validParcel, title: "ab" }).errors.title).toBeTruthy();
  expect(mustFail({ ...validParcel, title: "a".repeat(LIMITS.title.max + 1) }).errors.title).toBeTruthy();
  expect(mustBeValid({ ...validParcel, title: "a".repeat(LIMITS.title.max) }).title).toHaveLength(LIMITS.title.max);
  expect(mustFail({ ...validParcel, description: "too short" }).errors.description).toBeTruthy();
  expect(mustFail({ ...validParcel, title: "     " }).errors.title).toBeTruthy();
});

test("reading a form: missing fields become empty text and spaces are kept for echoing", () => {
  const formData = new FormData();
  formData.set("title", "  Hello  ");
  formData.set("kind", "parcel");
  const values = readListingFormValues(formData);
  expect(values.title).toBe("  Hello  ");
  expect(values.kind).toBe("parcel");
  expect(values.county).toBe("");
  expect(values.priceKes).toBe("");
});

test("slugify makes safe web addresses that match the database rule", () => {
  const databaseRule = /^[a-z0-9]+(-[a-z0-9]+)*$/;
  const cases: [string, string][] = [
    ["Sample Development A", "sample-development-a"],
    ["  Café  Réserve!! ", "cafe-reserve"],
    ["Plot 5 -- Phase 2", "plot-5-phase-2"],
    ["!!!", "listing"],
    ["", "listing"],
  ];
  for (const [title, expected] of cases) {
    expect(slugify(title)).toBe(expected);
    expect(slugify(title)).toMatch(databaseRule);
  }
  const long = slugify("word ".repeat(40));
  expect(long.length).toBeLessThanOrEqual(60);
  expect(long).toMatch(databaseRule);
});

test("slugWithSuffix keeps the first attempt and numbers the rest", () => {
  expect(slugWithSuffix("my-land", 1)).toBe("my-land");
  expect(slugWithSuffix("my-land", 2)).toBe("my-land-2");
  expect(slugWithSuffix("my-land", 10)).toBe("my-land-10");
});
