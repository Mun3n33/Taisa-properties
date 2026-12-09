import type { PublicationStatus } from "@/lib/admin/listings";

type ListingStatusInput = {
  isSample: boolean;
  publicationStatus: PublicationStatus;
};

export function canArchive(listing: ListingStatusInput): boolean {
  return !listing.isSample && listing.publicationStatus !== "archived";
}

export function canRestore(listing: ListingStatusInput): boolean {
  return !listing.isSample && listing.publicationStatus === "archived";
}
