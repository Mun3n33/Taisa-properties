"use client";

// The "Add listing" form (CR-11). It keeps what you typed, and shows a message under
// each field that needs fixing. It only calls the server action; the server decides.
import Link from "next/link";
import { useActionState } from "react";
import { createListing } from "@/app/admin/listing-actions";
import { INITIAL_CREATE_LISTING_STATE } from "@/lib/admin/create-listing-state";
import { ListingFormFields } from "@/components/admin/listing-form-fields";

export function ListingCreateForm() {
  const [state, formAction, pending] = useActionState(createListing, INITIAL_CREATE_LISTING_STATE);

  // noValidate: the server does all the checking, so the messages are always the same ones.
  return (
    <form action={formAction} noValidate className="space-y-6">
      <ListingFormFields key={state.attempt} state={state} formError={state.formError} />

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={pending}
          className="rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover disabled:opacity-60"
        >
          {pending ? "Saving…" : "Save as draft"}
        </button>
        <Link href="/admin/listings" className="text-sm font-medium text-primary underline underline-offset-4">
          Cancel
        </Link>
      </div>
    </form>
  );
}
