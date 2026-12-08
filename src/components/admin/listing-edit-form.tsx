"use client";

import Link from "next/link";
import { useActionState } from "react";
import { updateListing } from "@/app/admin/listing-actions";
import { ListingFormFields } from "@/components/admin/listing-form-fields";
import { INITIAL_EDIT_LISTING_STATE } from "@/lib/admin/edit-listing-state";
import { rowToFormValues } from "@/lib/admin/listing-edit";
import type { AdminListingForEdit } from "@/lib/admin/listings";

const STALE_MESSAGE =
  "This listing was changed by someone else after you opened it. Nothing was saved. Open the latest version, then make your changes again.";

export function ListingEditForm({ listing }: { listing: AdminListingForEdit }) {
  const [state, formAction, pending] = useActionState(updateListing, {
    ...INITIAL_EDIT_LISTING_STATE,
    values: rowToFormValues(listing),
  });

  return (
    <form action={formAction} noValidate className="mt-8 space-y-6">
      <input type="hidden" name="id" value={listing.id} />
      <input type="hidden" name="loadedAt" value={listing.updated_at} />

      <ListingFormFields
        key={state.attempt}
        state={state}
        formError={state.stale ? null : state.formError}
        lockedKind={listing.kind}
      />

      {state.stale && (
        <p role="alert" className="text-sm text-foreground">
          {STALE_MESSAGE}{" "}
          <Link href={`/admin/listings/${listing.id}/edit`} className="font-medium text-primary underline underline-offset-4">
            Open latest version
          </Link>
        </p>
      )}

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={pending}
          className="rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover disabled:opacity-60"
        >
          {pending ? "Saving…" : "Save changes"}
        </button>
        <Link href="/admin/listings" className="text-sm font-medium text-primary underline underline-offset-4">
          Cancel
        </Link>
      </div>
    </form>
  );
}
