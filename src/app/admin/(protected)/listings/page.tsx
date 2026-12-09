import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/common/button-link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { ListingBadge } from "@/components/listings/listing-badge";
import { requireStaff } from "@/lib/admin/auth";
import { getAdminListings, type PublicationStatus } from "@/lib/admin/listings";
import { canArchive, canDelete, canRestore } from "@/lib/admin/listing-status";
import { lookupMessage } from "@/lib/admin/lookup";
import { KIND_LABELS } from "@/lib/listings/labels";
import { archiveListing, restoreListing, setPublicationStatus } from "../../actions";

export const metadata: Metadata = { title: "Manage listings" };

const STATUS_LABELS: Record<PublicationStatus, string> = {
  published: "Published",
  draft: "Draft",
  archived: "Archived",
};

const STATUS_TONES = { published: "available", draft: "neutral", archived: "sold" } as const;

const MESSAGES: Record<string, string> = {
  published: "Listing published. It is now visible to the public.",
  draft: "Listing unpublished. It is now a draft, hidden from the public.",
  created: "Listing saved as a draft. Publish it from this list when it is ready.",
  updated: "Listing changes saved. It is still a draft.",
  "updated-live": "Listing changes saved. The public page now shows them.",
  unchanged: "No changes to save.",
  archived: "Listing archived. It is hidden from the public. Restore it from this list if you need it again.",
  restored: "Listing restored as a draft. Publish it from this list when it is ready.",
  deleted: "Listing permanently deleted. The audit log keeps a record of it.",
};

const ERRORS: Record<string, string> = {
  "not-saved": "The change was not saved. You may not have permission, the listing may no longer exist, or it may have been archived or changed by someone else. Reload this page and try again.",
  invalid: "That request was not valid.",
  "sample-locked": "Sample listings cannot be edited.",
  "archived-locked": "Archived listings cannot be edited.",
  stale: "This listing was changed by someone else after you loaded this page. Nothing was changed. Reload the list and try again.",
  "sample-protected": "Sample listings cannot be archived or deleted here.",
  "not-deletable": "Only drafts and archived listings can be deleted. Unpublish or archive it first.",
  "has-plots": "This development still has plots, so it cannot be deleted. Remove its plots first.",
};

export default async function AdminListingsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const staff = await requireStaff();
  const canEdit = staff.role !== "viewer";
  const [listings, params] = await Promise.all([getAdminListings(), searchParams]);

  const saved = lookupMessage(MESSAGES, params.saved);
  const error = lookupMessage(ERRORS, params.error);

  return (
    <Section>
      <Container>
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">Manage listings</h1>
        <p className="mt-2 text-muted-foreground">
          All listings, including drafts. {canEdit ? "Publishing or unpublishing changes what the public sees." : "Your account is read-only."}
        </p>
        {canEdit && (
          <div className="mt-4">
            <ButtonLink href="/admin/listings/new">Add listing</ButtonLink>
          </div>
        )}

        {saved && (
          <p role="status" className="mt-6 rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground">
            {saved}
          </p>
        )}
        {error && (
          <p role="alert" className="mt-6 rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground">
            {error}
          </p>
        )}

        <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-card">
          <table className="w-full min-w-[44rem] text-left text-sm">
            <caption className="sr-only">All listings</caption>
            <thead className="bg-muted text-muted-foreground">
              <tr>
                <th scope="col" className="px-4 py-3 font-medium">Listing</th>
                <th scope="col" className="px-4 py-3 font-medium">Type</th>
                <th scope="col" className="px-4 py-3 font-medium">Location</th>
                <th scope="col" className="px-4 py-3 font-medium">Status</th>
                <th scope="col" className="px-4 py-3 font-medium">Updated</th>
                <th scope="col" className="px-4 py-3 font-medium">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {listings.map((listing) => (
                <tr key={listing.id}>
                  <th scope="row" className="px-4 py-3 font-medium text-foreground">
                    {listing.publicationStatus === "published" ? (
                      <Link href={`/listings/${listing.slug}`} className="text-primary underline-offset-4 hover:underline">
                        {listing.title}
                      </Link>
                    ) : (
                      listing.title
                    )}
                    {listing.isSample && (
                      <span className="ml-2 align-middle">
                        <ListingBadge tone="sample">Sample</ListingBadge>
                      </span>
                    )}
                  </th>
                  <td className="px-4 py-3 text-foreground">{KIND_LABELS[listing.kind]}</td>
                  <td className="px-4 py-3 text-foreground">
                    {listing.town}, {listing.county}
                  </td>
                  <td className="px-4 py-3">
                    <ListingBadge tone={STATUS_TONES[listing.publicationStatus]}>
                      {STATUS_LABELS[listing.publicationStatus]}
                    </ListingBadge>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{listing.updatedAt.slice(0, 10)}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap items-center gap-2">
                      {canEdit && !listing.isSample && listing.publicationStatus !== "archived" && (
                        <Link
                          href={`/admin/listings/${listing.id}/edit`}
                          aria-label={`Edit ${listing.title}`}
                          className="rounded-md border border-border bg-card px-3 py-1.5 font-medium text-foreground hover:bg-muted"
                        >
                          Edit
                        </Link>
                      )}
                      {canEdit && listing.publicationStatus !== "archived" && (
                        <form action={setPublicationStatus}>
                          <input type="hidden" name="id" value={listing.id} />
                          <input
                            type="hidden"
                            name="status"
                            value={listing.publicationStatus === "published" ? "draft" : "published"}
                          />
                          <button
                            type="submit"
                            aria-label={`${listing.publicationStatus === "published" ? "Unpublish" : "Publish"} ${listing.title}`}
                            className="rounded-md border border-border bg-card px-3 py-1.5 font-medium text-foreground hover:bg-muted"
                          >
                            {listing.publicationStatus === "published" ? "Unpublish" : "Publish"}
                          </button>
                        </form>
                      )}
                      {canEdit && canArchive(listing) && (
                        <form action={archiveListing}>
                          <input type="hidden" name="id" value={listing.id} />
                          <input type="hidden" name="loadedAt" value={listing.updatedAt} />
                          <button
                            type="submit"
                            aria-label={`Archive ${listing.title}`}
                            className="rounded-md border border-border bg-card px-3 py-1.5 font-medium text-foreground hover:bg-muted"
                          >
                            Archive
                          </button>
                        </form>
                      )}
                      {canEdit && canRestore(listing) && (
                        <form action={restoreListing}>
                          <input type="hidden" name="id" value={listing.id} />
                          <input type="hidden" name="loadedAt" value={listing.updatedAt} />
                          <button
                            type="submit"
                            aria-label={`Restore ${listing.title}`}
                            className="rounded-md border border-border bg-card px-3 py-1.5 font-medium text-foreground hover:bg-muted"
                          >
                            Restore
                          </button>
                        </form>
                      )}
                      {canDelete(listing, staff.role) && (
                        <Link
                          href={`/admin/listings/${listing.id}/delete`}
                          aria-label={`Delete ${listing.title}`}
                          className="rounded-md border border-border bg-card px-3 py-1.5 font-medium text-foreground hover:bg-muted"
                        >
                          Delete
                        </Link>
                      )}
                      {!canEdit && <span className="text-muted-foreground">Read-only</span>}
                      {canEdit && listing.isSample && listing.publicationStatus === "archived" && (
                        <span className="text-muted-foreground">None</span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>
    </Section>
  );
}
