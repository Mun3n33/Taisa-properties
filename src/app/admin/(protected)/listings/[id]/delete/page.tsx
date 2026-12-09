import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ListingDeleteForm } from "@/components/admin/listing-delete-form";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { requireSuperAdmin } from "@/lib/admin/auth";
import { countPlotsForListing, getAdminListingForEdit } from "@/lib/admin/listings";
import { KIND_LABELS } from "@/lib/listings/labels";
import { isUuid } from "@/lib/admin/uuid";

export const metadata: Metadata = {
  title: "Delete listing permanently",
  robots: { index: false, follow: false },
};

export default async function DeleteListingPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireSuperAdmin();

  const { id } = await params;
  if (!isUuid(id)) notFound();

  const listing = await getAdminListingForEdit(id);
  if (!listing) notFound();
  if (listing.is_sample) redirect("/admin/listings?error=sample-protected");
  if (listing.publication_status === "published") redirect("/admin/listings?error=not-deletable");

  if (listing.kind === "development") {
    let plotCount: number;
    try {
      plotCount = await countPlotsForListing(id);
    } catch (caught) {
      console.error("DeleteListingPage: could not check development plots", caught);
      return (
        <Section>
          <Container className="max-w-3xl">
            <Link href="/admin/listings" className="text-sm font-medium text-primary underline underline-offset-4">
              Back to listings
            </Link>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-foreground">
              Delete listing permanently
            </h1>
            <p role="alert" className="mt-6 rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground">
              The plots could not be checked. Nothing was deleted. Please try again.
            </p>
          </Container>
        </Section>
      );
    }
    if (plotCount > 0) redirect("/admin/listings?error=has-plots");
  }

  return (
    <Section>
      <Container className="max-w-3xl">
        <Link href="/admin/listings" className="text-sm font-medium text-primary underline underline-offset-4">
          Back to listings
        </Link>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-foreground">
          Delete listing permanently
        </h1>
        <div className="mt-4 space-y-2 text-sm text-muted-foreground">
          <p>
            Listing: <span className="font-medium text-foreground">{listing.title}</span>
          </p>
          <p>Type: {KIND_LABELS[listing.kind]}</p>
        </div>
        <p role="alert" className="mt-6 rounded-xl border border-destructive bg-card px-4 py-3 text-sm text-foreground">
          This cannot be undone. The audit log keeps a record of what was removed.
        </p>
        <p role="note" className="mt-3 rounded-xl border border-border bg-card px-4 py-3 text-sm text-muted-foreground">
          Archive hides a listing from the public without deleting it.
        </p>
        <ListingDeleteForm key={listing.updated_at} listing={listing} />
      </Container>
    </Section>
  );
}
