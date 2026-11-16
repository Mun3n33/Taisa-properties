// Turns database rows into the Listing objects the site uses.
// Kept separate from the database call so it is easy to reason about.
import type { LandCategory, Listing, PlotStatus } from "./types";

// One row from the development_plots table (see supabase/migrations).
export type PlotRow = {
  id: string;
  plot_number: string;
  size_acres: number | string;
  price_kes: number | string;
  status: PlotStatus;
};

// One row from the land_listings table, with its plots embedded.
export type ListingRow = {
  id: string;
  slug: string;
  kind: "development" | "parcel";
  title: string;
  summary: string;
  description: string;
  county: string;
  town: string;
  category: LandCategory;
  size_acres: number | string | null;
  price_kes: number | string | null;
  parcel_status: PlotStatus | null;
  is_sample: boolean;
  development_plots: PlotRow[] | null;
};

// The database may send numbers as text (for exact decimals); convert them.
function toNumber(value: number | string): number {
  return typeof value === "number" ? value : Number(value);
}

function rowToListing(row: ListingRow): Listing {
  const base = {
    id: row.id,
    slug: row.slug,
    title: row.title,
    summary: row.summary,
    description: row.description,
    county: row.county,
    town: row.town,
    category: row.category,
    isSample: row.is_sample,
  };

  if (row.kind === "parcel") {
    if (row.size_acres === null || row.price_kes === null || row.parcel_status === null) {
      throw new Error(`Listing "${row.slug}" is a parcel but has no size, price or status.`);
    }
    return {
      ...base,
      kind: "parcel",
      sizeAcres: toNumber(row.size_acres),
      priceKes: toNumber(row.price_kes),
      status: row.parcel_status,
    };
  }

  const plots = (row.development_plots ?? [])
    .map((plot) => ({
      id: plot.id,
      plotNumber: plot.plot_number,
      sizeAcres: toNumber(plot.size_acres),
      priceKes: toNumber(plot.price_kes),
      status: plot.status,
    }))
    // "A-2" before "A-10"
    .sort((a, b) => a.plotNumber.localeCompare(b.plotNumber, "en", { numeric: true }));

  return { ...base, kind: "development", plots };
}

export function rowsToListings(rows: ListingRow[]): Listing[] {
  return rows.map(rowToListing);
}
