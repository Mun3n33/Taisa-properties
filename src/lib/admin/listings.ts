// Admin-side reads. These run as the signed-in person, so the database decides what they see
// (staff see drafts; everyone else would see only published listings).
import { createSupabaseSessionClient } from "@/lib/supabase/session";
import type { LandCategory, ListingKind, PlotStatus } from "@/lib/listings/types";

export type PublicationStatus = "draft" | "published" | "archived";

export type AdminListingForEdit = {
  id: string;
  kind: ListingKind;
  slug: string;
  title: string;
  summary: string;
  description: string;
  county: string;
  town: string;
  category: LandCategory;
  size_acres: number | string | null;
  price_kes: number | string | null;
  parcel_status: PlotStatus | null;
  publication_status: PublicationStatus;
  is_sample: boolean;
  updated_at: string;
};

export type AdminListing = {
  id: string;
  slug: string;
  title: string;
  kind: ListingKind;
  county: string;
  town: string;
  category: LandCategory;
  publicationStatus: PublicationStatus;
  isSample: boolean;
  updatedAt: string;
};

type AdminListingRow = {
  id: string;
  slug: string;
  title: string;
  kind: ListingKind;
  county: string;
  town: string;
  category: LandCategory;
  publication_status: PublicationStatus;
  is_sample: boolean;
  updated_at: string;
};

export async function getAdminListings(): Promise<AdminListing[]> {
  const supabase = await createSupabaseSessionClient();
  const { data, error } = await supabase
    .from("land_listings")
    .select("id, slug, title, kind, county, town, category, publication_status, is_sample, updated_at")
    .order("title");
  if (error) throw new Error(`Could not load listings: ${error.message}`);
  return ((data ?? []) as unknown as AdminListingRow[]).map((row) => ({
    id: row.id,
    slug: row.slug,
    title: row.title,
    kind: row.kind,
    county: row.county,
    town: row.town,
    category: row.category,
    publicationStatus: row.publication_status,
    isSample: row.is_sample,
    updatedAt: row.updated_at,
  }));
}

export async function getAdminListingForEdit(id: string): Promise<AdminListingForEdit | null> {
  const supabase = await createSupabaseSessionClient();
  const { data, error } = await supabase
    .from("land_listings")
    .select(
      "id, kind, slug, title, summary, description, county, town, category, size_acres, price_kes, parcel_status, publication_status, is_sample, updated_at",
    )
    .eq("id", id)
    .maybeSingle();
  if (error) throw new Error(`Could not load listing for editing: ${error.message}`);
  return data as unknown as AdminListingForEdit | null;
}

export async function getPlotStatusCounts(): Promise<Record<PlotStatus, number>> {
  const supabase = await createSupabaseSessionClient();
  const { data, error } = await supabase.from("development_plots").select("status");
  if (error) throw new Error(`Could not load plots: ${error.message}`);
  const counts: Record<PlotStatus, number> = { available: 0, reserved: 0, sold: 0 };
  for (const row of (data ?? []) as unknown as { status: PlotStatus }[]) counts[row.status] += 1;
  return counts;
}

export async function countPlotsForListing(listingId: string): Promise<number> {
  const supabase = await createSupabaseSessionClient();
  const { count, error } = await supabase
    .from("development_plots")
    .select("id", { count: "exact", head: true })
    .eq("listing_id", listingId);
  if (error) throw new Error(`Could not count plots for listing: ${error.message}`);
  if (count === null) throw new Error("Could not count plots for listing: the database returned no count.");
  return count;
}
