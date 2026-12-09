import type { PublicationStatus } from "@/lib/admin/listings";
import type { StaffRole } from "@/lib/admin/auth";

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

export function canDelete(listing: ListingStatusInput, role: StaffRole): boolean {
  return (
    role === "super_admin" &&
    !listing.isSample &&
    (listing.publicationStatus === "draft" || listing.publicationStatus === "archived")
  );
}

export function titleMatches(typed: string, title: string): boolean {
  return typed.trim().length > 0 && typed.trim() === title.trim();
}
