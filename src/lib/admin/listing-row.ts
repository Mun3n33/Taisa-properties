// Turns a checked listing into the row saved in the land_listings table (CR-11).
// Plain code with no database calls, so it is easy to test.
import type { NewListing } from "./listing-form";
import type { LandCategory, ListingKind, PlotStatus } from "../listings/types";

// The types say it plainly: a new listing is always a draft and is never sample data.
// Publishing is a separate step (the Publish button on the listings page).
export type ListingRow = {
  slug: string;
  kind: ListingKind;
  title: string;
  summary: string;
  description: string;
  county: string;
  town: string;
  category: LandCategory;
  size_acres: number | null;
  price_kes: number | null;
  parcel_status: PlotStatus | null;
  publication_status: "draft";
  is_sample: false;
};

export function toListingRow(listing: NewListing, slug: string): ListingRow {
  const common = {
    slug,
    title: listing.title,
    summary: listing.summary,
    description: listing.description,
    county: listing.county,
    town: listing.town,
    category: listing.category,
    publication_status: "draft" as const,
    is_sample: false as const,
  };

  if (listing.kind === "parcel") {
    return {
      ...common,
      kind: "parcel",
      size_acres: listing.sizeAcres,
      price_kes: listing.priceKes,
      parcel_status: listing.parcelStatus,
    };
  }

  // A development has no size, price or status of its own: its plots do. The database
  // requires these three to be empty for a development.
  return { ...common, kind: "development", size_acres: null, price_kes: null, parcel_status: null };
}
