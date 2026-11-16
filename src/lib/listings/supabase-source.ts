// Reads published listings (and their plots) from Supabase.
import { createSupabaseClient } from "@/lib/supabase/server";
import { rowsToListings, type ListingRow } from "./map-rows";
import type { Listing } from "./types";

const LISTING_COLUMNS =
  "id, slug, kind, title, summary, description, county, town, category, size_acres, price_kes, parcel_status, is_sample, development_plots(id, plot_number, size_acres, price_kes, status)";

export async function fetchPublishedListings(): Promise<Listing[]> {
  const supabase = createSupabaseClient();
  const { data, error } = await supabase
    .from("land_listings")
    .select(LISTING_COLUMNS)
    // The database already hides unpublished rows from the public; this makes it explicit.
    .eq("publication_status", "published")
    .order("title");
  if (error) throw new Error(`Could not load listings: ${error.message}`);
  return rowsToListings((data ?? []) as unknown as ListingRow[]);
}
