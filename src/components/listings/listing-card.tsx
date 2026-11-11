import Link from "next/link";
import { formatAcreRange, formatKes } from "@/lib/format";
import { KIND_LABELS, STATUS_LABELS } from "@/lib/listings/labels";
import { availablePlotCount, listingPriceFromKes, listingSizeRangeAcres } from "@/lib/listings/queries";
import type { Listing } from "@/lib/listings/types";
import { ListingBadge } from "./listing-badge";
import { ListingImagePlaceholder } from "./listing-image-placeholder";

export function ListingCard({ listing }: { listing: Listing }) {
  const priceFrom = listingPriceFromKes(listing);
  const size = listingSizeRangeAcres(listing);

  let priceText = "No plots available";
  if (priceFrom !== null) {
    priceText = listing.kind === "development" ? `From ${formatKes(priceFrom)}` : formatKes(priceFrom);
  }

  return (
    <article className="relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm focus-within:ring-2 focus-within:ring-ring">
      <ListingImagePlaceholder />
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex flex-wrap gap-2">
          {listing.isSample && <ListingBadge tone="sample">Sample listing</ListingBadge>}
          <ListingBadge>{KIND_LABELS[listing.kind]}</ListingBadge>
          {listing.kind === "parcel" && (
            <ListingBadge tone={listing.status}>{STATUS_LABELS[listing.status]}</ListingBadge>
          )}
        </div>
        <h2 className="text-lg font-semibold tracking-tight text-foreground">
          {/* The link stretches over the whole card (after:inset-0), so the entire card is clickable. */}
          <Link href={`/listings/${listing.slug}`} className="after:absolute after:inset-0">
            {listing.title}
          </Link>
        </h2>
        <p className="text-sm text-muted-foreground">
          {listing.town}, {listing.county}
        </p>
        <div className="mt-auto space-y-1 pt-2 text-sm">
          <p className="font-semibold text-foreground">{priceText}</p>
          <p className="text-muted-foreground">{formatAcreRange(size.min, size.max)}</p>
          {listing.kind === "development" && (
            <p className="text-muted-foreground">
              {availablePlotCount(listing)} of {listing.plots.length} plots available
            </p>
          )}
        </div>
      </div>
    </article>
  );
}
