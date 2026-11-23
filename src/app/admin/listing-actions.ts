"use server";
// Server actions for the admin listing forms (CR-11).
// Like every admin action, each one re-checks who is asking; the database checks again.
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/admin/auth";
import type { CreateListingState } from "@/lib/admin/create-listing-state";
import {
  readListingFormValues,
  slugify,
  slugWithSuffix,
  validateListingForm,
} from "@/lib/admin/listing-form";
import { toListingRow, type ListingRow } from "@/lib/admin/listing-row";
import { createSupabaseSessionClient } from "@/lib/supabase/session";

// How many web addresses to try (my-land, my-land-2, my-land-3 ...) before giving up.
const MAX_SLUG_ATTEMPTS = 10;

const NO_PERMISSION_MESSAGE = "You do not have permission to add listings. Nothing was saved.";
const SAVE_FAILED_MESSAGE = "The listing could not be saved. Nothing was saved. Please try again.";
const NO_FREE_SLUG_MESSAGE =
  "Could not find a free web address for this title. Nothing was saved. Try a slightly different title.";

type InsertOutcome = "saved" | "slug-taken" | "no-permission" | "failed";

// One attempt to save the row. The database has the final say: its row-level security
// decides whether this person may add listings, and its unique rule decides if the slug is free.
// Database error details go to the server log only, never to the page.
async function tryInsert(row: ListingRow): Promise<InsertOutcome> {
  try {
    const supabase = await createSupabaseSessionClient();
    const { error } = await supabase.from("land_listings").insert(row);
    if (!error) return "saved";
    if (error.code === "23505") return "slug-taken"; // unique violation: the slug is already used
    if (error.code === "42501") return "no-permission"; // row-level security refused the insert
    console.error("createListing: insert failed", error.code, error.message);
    return "failed";
  } catch (caught) {
    console.error("createListing: insert threw", caught);
    return "failed";
  }
}

// React passes the previous state first and the form data second (useActionState).
export async function createListing(
  previous: CreateListingState,
  formData: FormData,
): Promise<CreateListingState> {
  await requireAdmin();

  // The server checks everything again. Only the text fields are read from the form, so a
  // forged "status" or "is_sample" field has no effect: toListingRow() sets those itself.
  const values = readListingFormValues(formData);
  const result = validateListingForm(values);
  const attempt = previous.attempt + 1;

  if (!result.ok) {
    return { attempt, values, errors: result.errors, formError: null };
  }

  const baseSlug = slugify(result.listing.title);
  for (let tryNumber = 1; tryNumber <= MAX_SLUG_ATTEMPTS; tryNumber++) {
    const row = toListingRow(result.listing, slugWithSuffix(baseSlug, tryNumber));
    const outcome = await tryInsert(row);

    // redirect() works by throwing, so it must stay outside any try/catch (tryInsert has its own).
    if (outcome === "saved") redirect("/admin/listings?saved=created");
    if (outcome === "slug-taken") continue; // try the next number

    const formError = outcome === "no-permission" ? NO_PERMISSION_MESSAGE : SAVE_FAILED_MESSAGE;
    return { attempt, values, errors: {}, formError };
  }

  return { attempt, values, errors: {}, formError: NO_FREE_SLUG_MESSAGE };
}
