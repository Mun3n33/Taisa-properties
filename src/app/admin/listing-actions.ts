"use server";
// Server actions for the admin listing forms (CR-11).
// Like every admin action, each one re-checks who is asking; the database checks again.
import { requireAdmin } from "@/lib/admin/auth";
import type { CreateListingState } from "@/lib/admin/create-listing-state";
import { readListingFormValues, validateListingForm } from "@/lib/admin/listing-form";

// CR-11 step 2: this only CHECKS the form and saves nothing. Saving is added in step 3.
// React passes the previous state first and the form data second (useActionState).
export async function createListing(
  previous: CreateListingState,
  formData: FormData,
): Promise<CreateListingState> {
  await requireAdmin();

  const values = readListingFormValues(formData);
  const result = validateListingForm(values);
  const attempt = previous.attempt + 1;

  if (!result.ok) {
    return { attempt, values, errors: result.errors, notice: null };
  }
  return {
    attempt,
    values,
    errors: {},
    notice: "The details look valid. Nothing was saved: saving is added in the next step of CR-11.",
  };
}
