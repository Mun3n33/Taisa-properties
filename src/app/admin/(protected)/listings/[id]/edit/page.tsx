import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ListingEditForm } from "@/components/admin/listing-edit-form";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { requireAdmin } from "@/lib/admin/auth";
import { getAdminListingForEdit } from "@/lib/admin/listings";
import { isUuid } from "@/lib/admin/uuid";

export const metadata: Metadata = { title: "Edit listing" };

export default async function EditListingPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdmin();

  const { id } = await params;
  if (!isUuid(id)) notFound();

  const listing = await getAdminListingForEdit(id);
  if (!listing) notFound();
  if (listing.is_sample) redirect("/admin/listings?error=sample-locked");
  if (listing.publication_status === "archived") redirect("/admin/listings?error=archived-locked");

  const typeLabel = listing.kind === "parcel" ? "Parcel" : "Development";

  return (
    <Section>
      <Container className="max-w-3xl">
        <Link href="/admin/listings" className="text-sm font-medium text-primary underline underline-offset-4">
          Back to listings
        </Link>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-foreground">Edit listing</h1>
        <div className="mt-4 space-y-2 text-sm text-muted-foreground">
          <p>Type: {typeLabel}. This cannot be changed.</p>
          <p>
            Web address: <span className="font-medium text-foreground">/listings/{listing.slug}</span>. It does not change
            when the title changes.
          </p>
        </div>
        {listing.publication_status === "published" && (
          <p role="note" className="mt-6 rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground">
            This listing is published. Saving changes updates the public page straight away.
          </p>
        )}
        <ListingEditForm key={listing.updated_at} listing={listing} />
      </Container>
    </Section>
  );
}
