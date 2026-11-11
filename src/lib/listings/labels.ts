// Human-readable text for the codes used in the listing data.
import type { LandCategory, ListingKind, PlotStatus } from "./types";

export const KIND_LABELS: Record<ListingKind, string> = {
  development: "Development",
  parcel: "Land parcel",
};

export const CATEGORY_LABELS: Record<LandCategory, string> = {
  residential: "Residential",
  agricultural: "Agricultural",
  commercial: "Commercial",
  "mixed-use": "Mixed use",
};

export const STATUS_LABELS: Record<PlotStatus, string> = {
  available: "Available",
  reserved: "Reserved",
  sold: "Sold",
};
