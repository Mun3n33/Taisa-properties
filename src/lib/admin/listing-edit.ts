import { EMPTY_LISTING_FORM } from "@/lib/admin/listing-form";
import type { NewListing, ListingFormValues } from "@/lib/admin/listing-form";
import type { AdminListingForEdit } from "@/lib/admin/listings";
import type { LandCategory, PlotStatus } from "@/lib/listings/types";

type ListingUpdateBase = {
  title: string;
  summary: string;
  description: string;
  county: string;
  town: string;
  category: LandCategory;
};

export type ListingUpdate =
  | (ListingUpdateBase & {
      size_acres: number;
      price_kes: number;
      parcel_status: PlotStatus;
    })
  | ListingUpdateBase;

function numberAsText(value: number | string | null): string {
  return value === null ? "" : String(Number(value));
}

export function rowToFormValues(row: AdminListingForEdit): ListingFormValues {
  return {
    ...EMPTY_LISTING_FORM,
    kind: row.kind,
    title: row.title,
    summary: row.summary,
    description: row.description,
    county: row.county,
    town: row.town,
    category: row.category,
    sizeAcres: row.kind === "parcel" ? numberAsText(row.size_acres) : "",
    priceKes: row.kind === "parcel" ? numberAsText(row.price_kes) : "",
    parcelStatus: row.kind === "parcel" ? row.parcel_status ?? "" : EMPTY_LISTING_FORM.parcelStatus,
  };
}

export function toListingUpdate(listing: NewListing): ListingUpdate {
  const common: ListingUpdateBase = {
    title: listing.title,
    summary: listing.summary,
    description: listing.description,
    county: listing.county,
    town: listing.town,
    category: listing.category,
  };

  if (listing.kind === "parcel") {
    return {
      ...common,
      size_acres: listing.sizeAcres,
      price_kes: listing.priceKes,
      parcel_status: listing.parcelStatus,
    };
  }

  return common;
}

function normalizeText(value: string): string {
  return value.replace(/\r\n/g, "\n");
}

export function listingHasChanges(stored: AdminListingForEdit, listing: NewListing): boolean {
  const update = toListingUpdate(listing);
  return Object.entries(update).some(([key, nextValue]) => {
    const storedValue = stored[key as keyof AdminListingForEdit];
    if (typeof nextValue === "number") return Number(storedValue) !== nextValue;
    return normalizeText(String(storedValue ?? "")) !== normalizeText(String(nextValue));
  });
}
