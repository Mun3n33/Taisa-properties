"use client";

import Link from "next/link";
import { useActionState } from "react";
import { deleteListing } from "@/app/admin/listing-actions";
import { INITIAL_DELETE_LISTING_STATE } from "@/lib/admin/delete-listing-state";
import type { AdminListingForEdit } from "@/lib/admin/listings";

export function ListingDeleteForm({ listing }: { listing: AdminListingForEdit }) {
  const [state, formAction, pending] = useActionState(deleteListing, INITIAL_DELETE_LISTING_STATE);

  return (
    <form action={formAction} noValidate className="mt-8 space-y-6">
      <input type="hidden" name="id" value={listing.id} />
      <input type="hidden" name="loadedAt" value={listing.updated_at} />

      <div className="space-y-2">
        <p className="font-medium text-foreground">{listing.title}</p>
        <label htmlFor="typedTitle" className="block text-sm font-medium text-foreground">
          Type the listing title to confirm
        </label>
        <input
          key={state.attempt}
          id="typedTitle"
          name="typedTitle"
          type="text"
          autoComplete="off"
          defaultValue={state.typedTitle}
          maxLength={300}
          className="w-full rounded-md border border-border bg-background px-3 py-2 text-foreground"
        />
      </div>

      {state.stale ? (
        <p role="alert" className="text-sm text-foreground">
          {state.formError}{" "}
          <Link
            href={`/admin/listings/${listing.id}/delete`}
            className="font-medium text-primary underline underline-offset-4"
          >
            Open latest version
          </Link>
        </p>
      ) : (
        state.formError && (
          <p role="alert" className="text-sm text-foreground">
            {state.formError}
          </p>
        )
      )}

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={pending}
          className="rounded-md bg-destructive px-5 py-3 text-sm font-semibold text-destructive-foreground transition-colors hover:opacity-90 disabled:opacity-60"
        >
          {pending ? "Deleting…" : "Delete permanently"}
        </button>
        <Link href="/admin/listings" className="text-sm font-medium text-primary underline underline-offset-4">
          Cancel
        </Link>
      </div>
    </form>
  );
}
