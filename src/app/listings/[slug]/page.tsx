import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { ListingBadge } from "@/components/listings/listing-badge";
import { ListingImagePlaceholder } from "@/components/listings/listing-image-placeholder";
import { PlotsTable } from "@/components/listings/plots-table";
import { SampleDataNotice } from "@/components/listings/sample-data-notice";
import { formatAcreRange, formatArea, formatKes } from "@/lib/format";
import { CATEGORY_LABELS, KIND_LABELS, STATUS_LABELS } from "@/lib/listings/labels";
import {
  availablePlotCount,
  getListingBySlug,
  listingPriceFromKes,
  listingSizeRangeAcres,
} from "@/lib/listings/queries";

type ListingPageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: ListingPageProps): Promise<Metadata> {
  const { slug } = await params;
  const listing = await getListingBySlug(slug);
  if (!listing) return { title: "Listing not found" };
  return {
    title: listing.title,
    description: listing.summary,
    // Sample data is kept out of search engines.
    ...(listing.isSample ? { robots: { index: false, follow: false } } : {}),
  };
}

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="mt-1 font-semibold text-foreground">{children}</dd>
    </div>
  );
}

export default async function ListingPage({ params }: ListingPageProps) {
  const { slug } = await params;
  const listing = await getListingBySlug(slug);
  if (!listing) notFound();

  const priceFrom = listingPriceFromKes(listing);
  const size = listingSizeRangeAcres(listing);

  return (
    <Section>
      <Container>
        <Link href="/listings" className="text-sm font-medium text-primary underline underline-offset-4">
          Back to all listings
        </Link>

        <div className="mt-4 flex flex-wrap gap-2">
          {listing.isSample && <ListingBadge tone="sample">Sample listing</ListingBadge>}
          <ListingBadge>{KIND_LABELS[listing.kind]}</ListingBadge>
          {listing.kind === "parcel" && (
            <ListingBadge tone={listing.status}>{STATUS_LABELS[listing.status]}</ListingBadge>
          )}
        </div>

        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {listing.title}
        </h1>
        <p className="mt-2 text-muted-foreground">
          {listing.town}, {listing.county}
        </p>

        {listing.isSample && (
          <div className="mt-6">
            <SampleDataNotice />
          </div>
        )}

        <div className="mt-8 overflow-hidden rounded-2xl border border-border">
          <ListingImagePlaceholder />
        </div>

        <dl className="mt-8 grid gap-6 rounded-2xl border border-border bg-card p-6 sm:grid-cols-2 lg:grid-cols-4">
          {listing.kind === "parcel" ? (
            <>
              <Fact label="Price">{formatKes(listing.priceKes)}</Fact>
              <Fact label="Size">{formatArea(listing.sizeAcres)}</Fact>
            </>
          ) : (
            <>
              <Fact label="Price from">{priceFrom === null ? "No plots available" : formatKes(priceFrom)}</Fact>
              <Fact label="Plot sizes">{formatAcreRange(size.min, size.max)}</Fact>
              <Fact label="Plots available">
                {availablePlotCount(listing)} of {listing.plots.length}
              </Fact>
            </>
          )}
          <Fact label="Land category">{CATEGORY_LABELS[listing.category]}</Fact>
        </dl>

        <h2 className="mt-10 text-xl font-semibold tracking-tight text-foreground">About this land</h2>
        <p className="mt-2 max-w-3xl text-muted-foreground">{listing.description}</p>

        {listing.kind === "development" && (
          <>
            <h2 className="mt-10 text-xl font-semibold tracking-tight text-foreground">Plots</h2>
            <div className="mt-4">
              <PlotsTable plots={listing.plots} />
            </div>
          </>
        )}
      </Container>
    </Section>
  );
}
