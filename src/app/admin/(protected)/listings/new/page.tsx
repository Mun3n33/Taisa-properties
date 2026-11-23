import type { Metadata } from "next";
import Link from "next/link";
import { ListingCreateForm } from "@/components/admin/listing-create-form";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { requireAdmin } from "@/lib/admin/auth";

export const metadata: Metadata = { title: "Add listing" };

export default async function NewListingPage() {
  // Only admins may add listings. Viewers are sent back; signed-out visitors go to sign-in.
  // (The proxy and the database check too; this page never relies on them alone.)
  await requireAdmin();

  return (
    <Section>
      <Container>
        <Link href="/admin/listings" className="text-sm font-medium text-primary underline-offset-4 hover:underline">
          Back to listings
        </Link>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-foreground">Add listing</h1>
        <p className="mt-2 text-muted-foreground">
          New listings start as drafts. Nothing is visible to the public until you publish it.
        </p>
        <div className="mt-6 max-w-2xl">
          <ListingCreateForm />
        </div>
      </Container>
    </Section>
  );
}
