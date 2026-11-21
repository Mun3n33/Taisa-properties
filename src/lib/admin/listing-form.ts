// Rules for the "Add listing" form (CR-11).
// These are plain functions with no Next.js or database code, so they are easy to
// test. The server action calls validateListingForm(); it never trusts the browser.
import { LAND_CATEGORIES } from "../listings/types";
import type { LandCategory, ListingKind, PlotStatus } from "../listings/types";

const LISTING_KINDS: readonly ListingKind[] = ["development", "parcel"];
const PARCEL_STATUSES: readonly PlotStatus[] = ["available", "reserved", "sold"];

// The limits are shared by the form (so people see them) and the checks below.
export const LIMITS = {
  title: { min: 3, max: 120 },
  summary: { min: 10, max: 280 },
  description: { min: 20, max: 5000 },
  place: { min: 2, max: 80 }, // county and town
  sizeAcres: { max: 100_000 },
  priceKes: { max: 100_000_000_000 },
} as const;

// What the form sends: every field is text, exactly as typed.
export type ListingFormValues = {
  kind: string;
  title: string;
  summary: string;
  description: string;
  county: string;
  town: string;
  category: string;
  sizeAcres: string;
  priceKes: string;
  parcelStatus: string;
};

export type ListingFormField = keyof ListingFormValues;
export type ListingFormErrors = Partial<Record<ListingFormField, string>>;

// What a blank form starts with.
export const EMPTY_LISTING_FORM: ListingFormValues = {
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

// A listing that passed every check, with real numbers instead of text.
// A development has no size, price or status of its own (its plots do).
type NewListingBase = {
  title: string;
  summary: string;
  description: string;
  county: string;
  town: string;
  category: LandCategory;
};

export type NewListing =
  | (NewListingBase & {
      kind: "parcel";
      sizeAcres: number;
      priceKes: number;
      parcelStatus: PlotStatus;
    })
  | (NewListingBase & { kind: "development" });

export type ValidationResult =
  | { ok: true; listing: NewListing }
  | { ok: false; errors: ListingFormErrors; values: ListingFormValues };

// Reads the form's fields as text. A missing field (or a file) becomes "".
export function readListingFormValues(formData: FormData): ListingFormValues {
  const text = (name: ListingFormField): string => {
    const value = formData.get(name);
    return typeof value === "string" ? value : "";
  };
  return {
    kind: text("kind"),
    title: text("title"),
    summary: text("summary"),
    description: text("description"),
    county: text("county"),
    town: text("town"),
    category: text("category"),
    sizeAcres: text("sizeAcres"),
    priceKes: text("priceKes"),
    parcelStatus: text("parcelStatus"),
  };
}

function checkText(
  errors: ListingFormErrors,
  field: ListingFormField,
  value: string,
  limit: { min: number; max: number },
  label: string,
) {
  if (value.length === 0) errors[field] = `${label} is required.`;
  else if (value.length < limit.min) errors[field] = `${label} must be at least ${limit.min} characters.`;
  else if (value.length > limit.max) errors[field] = `${label} must be at most ${limit.max} characters.`;
}

// Acres: digits with up to 3 decimals ("2", "0.5", "12.125"). No signs, commas or exponents.
function parseSizeAcres(raw: string): number | null {
  if (!/^\d+(\.\d{1,3})?$/.test(raw)) return null;
  const size = Number(raw);
  return size > 0 && size <= LIMITS.sizeAcres.max ? size : null;
}

// Kenyan shillings: a whole number of at least 1.
function parsePriceKes(raw: string): number | null {
  if (!/^\d+$/.test(raw)) return null;
  const price = Number(raw);
  return Number.isSafeInteger(price) && price >= 1 && price <= LIMITS.priceKes.max ? price : null;
}

export function validateListingForm(values: ListingFormValues): ValidationResult {
  const errors: ListingFormErrors = {};

  const title = values.title.trim();
  const summary = values.summary.trim();
  const description = values.description.trim();
  const county = values.county.trim();
  const town = values.town.trim();

  // find() returns the matching allowed value, or undefined for anything else.
  const kind = LISTING_KINDS.find((k) => k === values.kind);
  const category = LAND_CATEGORIES.find((c) => c === values.category);
  const parcelStatus = PARCEL_STATUSES.find((s) => s === values.parcelStatus);

  if (!kind) errors.kind = "Choose a type.";
  checkText(errors, "title", title, LIMITS.title, "Title");
  checkText(errors, "summary", summary, LIMITS.summary, "Summary");
  checkText(errors, "description", description, LIMITS.description, "Description");
  checkText(errors, "county", county, LIMITS.place, "County");
  checkText(errors, "town", town, LIMITS.place, "Town");
  if (!category) errors.category = "Choose a land category.";

  // Size, price and status matter only for a parcel. For a development they are ignored.
  let sizeAcres: number | null = null;
  let priceKes: number | null = null;
  if (kind === "parcel") {
    sizeAcres = parseSizeAcres(values.sizeAcres.trim());
    if (sizeAcres === null) {
      errors.sizeAcres = "Enter the size in acres, for example 2.5 (up to 3 decimals).";
    }
    priceKes = parsePriceKes(values.priceKes.trim());
    if (priceKes === null) {
      errors.priceKes = "Enter the price in whole Kenyan shillings, for example 2500000.";
    }
    if (!parcelStatus) errors.parcelStatus = "Choose a status.";
  }

  if (!kind || !category || Object.keys(errors).length > 0) {
    return { ok: false, errors, values };
  }

  const base = { title, summary, description, county, town, category };

  if (kind === "development") {
    return { ok: true, listing: { ...base, kind: "development" } };
  }

  // A parcel: the checks above guarantee these three exist. This test is for TypeScript.
  if (sizeAcres === null || priceKes === null || !parcelStatus) {
    return { ok: false, errors, values };
  }
  return { ok: true, listing: { ...base, kind: "parcel", sizeAcres, priceKes, parcelStatus } };
}

// Turns a title into a web address part: "Café Réserve!" becomes "cafe-reserve".
// The result always matches the database rule: a-z, 0-9 and single hyphens.
export function slugify(title: string): string {
  const slug = title
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "") // remove accents
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+/, "")
    .slice(0, 60)
    .replace(/-+$/, "");
  return slug || "listing";
}

// When a slug is taken, try base, base-2, base-3 and so on.
export function slugWithSuffix(base: string, attempt: number): string {
  return attempt <= 1 ? base : `${base}-${attempt}`;
}
