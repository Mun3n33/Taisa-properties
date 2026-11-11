import type { Metadata } from "next";
import { ButtonLink } from "@/components/common/button-link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { ListingCard } from "@/components/listings/listing-card";
import { ListingFilterForm } from "@/components/listings/listing-filter-form";
import { SampleDataNotice } from "@/components/listings/sample-data-notice";
import { getCounties, getListings, hasSampleListings, parseFilters } from "@/lib/listings/queries";

export async function generateMetadata(): Promise<Metadata> {
  const hasSamples = await hasSampleListings();
  return {
    title: "Browse land",
    description: "Browse land parcels and developments from Taisa Properties.",
    // While any listing is sample data, keep the page out of search engines.
    ...(hasSamples ? { robots: { index: false, follow: false } } : {}),
  };
}

type ListingsPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function ListingsPage({ searchParams }: ListingsPageProps) {
  const filters = parseFilters(await searchParams);
  const [listings, counties, hasSamples] = await Promise.all([
    getListings(filters),
    getCounties(),
    hasSampleListings(),
  ]);

  return (
    <Section>
      <Container>
        <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">Browse land</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Land parcels and developments divided into individual plots.
        </p>

        {hasSamples && (
          <div className="mt-6">
            <SampleDataNotice />
          </div>
        )}

        <div className="mt-6">
          <ListingFilterForm filters={filters} counties={counties} />
        </div>

        <p className="mt-8 text-sm text-muted-foreground" aria-live="polite">
          {listings.length} {listings.length === 1 ? "listing" : "listings"} found
        </p>

        {listings.length === 0 ? (
          <div className="mt-4 rounded-2xl border border-border bg-card px-6 py-12 text-center">
            <p className="font-medium text-foreground">No listings match your filters.</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Try removing a filter or searching for something broader.
            </p>
            <ButtonLink href="/listings" variant="secondary" className="mt-4">
              Show all listings
            </ButtonLink>
          </div>
        ) : (
          <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {listings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        )}
      </Container>
    </Section>
  );
}
