// How the site reads listings. Every function is async on purpose: in Phase 3 the
// bodies change to database queries and nothing that calls them has to change.
import { cache } from "react";
import { sampleListings } from "./sample-data";
import { fetchPublishedListings } from "./supabase-source";
import { LAND_CATEGORIES } from "./types";
import type { Development, LandCategory, Listing, ListingKind } from "./types";

export type SortOption = "price-asc" | "price-desc";

// Where listings come from. Set LISTINGS_SOURCE=supabase (in .env.local) to read the
// database; anything else uses the built-in sample data. cache() makes sure one page
// view loads the listings once, however many functions ask for them.
const loadListings = cache(async (): Promise<Listing[]> => {
  return process.env.LISTINGS_SOURCE === "supabase" ? fetchPublishedListings() : sampleListings;
});

export type ListingFilters = {
  q?: string;
  kind?: ListingKind;
  county?: string;
  category?: LandCategory;
  maxPriceKes?: number;
  minSizeAcres?: number;
  sort?: SortOption;
};

type RawSearchParams = Record<string, string | string[] | undefined>;

// First value of a query parameter, trimmed. Empty becomes undefined.
function firstValue(value: string | string[] | undefined): string | undefined {
  const text = (Array.isArray(value) ? value[0] : value)?.trim();
  return text ? text : undefined;
}

function positiveNumber(value: string | undefined): number | undefined {
  if (value === undefined) return undefined;
  const number = Number(value);
  return Number.isFinite(number) && number > 0 ? number : undefined;
}

/** Turns URL query parameters into filters. Invalid values are ignored, never an error. */
export function parseFilters(params: RawSearchParams): ListingFilters {
  const kind = firstValue(params.kind);
  const category = firstValue(params.category);
  const sort = firstValue(params.sort);
  return {
    q: firstValue(params.q),
    kind: kind === "development" || kind === "parcel" ? kind : undefined,
    county: firstValue(params.county),
    category: LAND_CATEGORIES.find((item) => item === category),
    maxPriceKes: positiveNumber(firstValue(params.maxPrice)),
    minSizeAcres: positiveNumber(firstValue(params.minSize)),
    sort: sort === "price-asc" || sort === "price-desc" ? sort : undefined,
  };
}

/** Parcel: its price. Development: the cheapest AVAILABLE plot, or null if none is available. */
export function listingPriceFromKes(listing: Listing): number | null {
  if (listing.kind === "parcel") return listing.priceKes;
  const prices = listing.plots.filter((plot) => plot.status === "available").map((plot) => plot.priceKes);
  return prices.length > 0 ? Math.min(...prices) : null;
}

/** Smallest and largest size in acres (one value for a parcel, plot sizes for a development). */
export function listingSizeRangeAcres(listing: Listing): { min: number; max: number } {
  if (listing.kind === "parcel") return { min: listing.sizeAcres, max: listing.sizeAcres };
  const sizes = listing.plots.map((plot) => plot.sizeAcres);
  if (sizes.length === 0) return { min: 0, max: 0 };
  return { min: Math.min(...sizes), max: Math.max(...sizes) };
}

export function availablePlotCount(development: Development): number {
  return development.plots.filter((plot) => plot.status === "available").length;
}

function matches(listing: Listing, filters: ListingFilters): boolean {
  if (filters.kind && listing.kind !== filters.kind) return false;
  if (filters.county && listing.county.toLowerCase() !== filters.county.toLowerCase()) return false;
  if (filters.category && listing.category !== filters.category) return false;
  if (filters.q) {
    const text = `${listing.title} ${listing.town} ${listing.county}`.toLowerCase();
    if (!text.includes(filters.q.toLowerCase())) return false;
  }
  if (filters.maxPriceKes !== undefined) {
    const priceFrom = listingPriceFromKes(listing);
    if (priceFrom === null || priceFrom > filters.maxPriceKes) return false;
  }
  if (filters.minSizeAcres !== undefined && listingSizeRangeAcres(listing).max < filters.minSizeAcres) {
    return false;
  }
  return true;
}

export async function getListings(filters: ListingFilters = {}): Promise<Listing[]> {
  const all = await loadListings();
  const results = all.filter((listing) => matches(listing, filters));
  if (!filters.sort) return results;
  const direction = filters.sort === "price-asc" ? 1 : -1;
  return results.sort((a, b) => {
    const priceA = listingPriceFromKes(a);
    const priceB = listingPriceFromKes(b);
    if (priceA === null && priceB === null) return 0;
    if (priceA === null) return 1; // listings with no price go last
    if (priceB === null) return -1;
    return (priceA - priceB) * direction;
  });
}

/** True while any listing is placeholder data (drives the sample notice and the noindex rule). */
export async function hasSampleListings(): Promise<boolean> {
  return (await loadListings()).some((listing) => listing.isSample);
}

export async function getListingBySlug(slug: string): Promise<Listing | undefined> {
  return (await loadListings()).find((listing) => listing.slug === slug);
}

export async function getCounties(): Promise<string[]> {
  return Array.from(new Set((await loadListings()).map((listing) => listing.county))).sort();
}
