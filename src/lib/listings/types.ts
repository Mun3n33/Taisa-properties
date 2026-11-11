// The shape of land listings. These types mirror the database tables planned for
// Phase 3, so swapping the sample data for real data later is a small change.

export const LAND_CATEGORIES = ["residential", "agricultural", "commercial", "mixed-use"] as const;
export type LandCategory = (typeof LAND_CATEGORIES)[number];

export type PlotStatus = "available" | "reserved" | "sold";
export type ListingKind = "development" | "parcel";

// One plot inside a development.
export type Plot = {
  id: string;
  plotNumber: string;
  sizeAcres: number;
  priceKes: number;
  status: PlotStatus;
};

type ListingBase = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  description: string;
  county: string;
  town: string;
  category: LandCategory;
  // True for placeholder data. Real listings (Phase 3) set this to false.
  isSample: boolean;
};

// A single piece of land that is not part of a development.
export type Parcel = ListingBase & {
  kind: "parcel";
  sizeAcres: number;
  priceKes: number;
  status: PlotStatus;
};

// A larger area of land divided into plots.
export type Development = ListingBase & {
  kind: "development";
  plots: Plot[];
};

export type Listing = Parcel | Development;
