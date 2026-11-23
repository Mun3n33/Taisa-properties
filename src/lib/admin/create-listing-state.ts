// What the "Add listing" form remembers between submissions (CR-11).
// It lives in its own file because a "use server" file may export only async functions.
import { EMPTY_LISTING_FORM } from "@/lib/admin/listing-form";
import type { ListingFormErrors, ListingFormValues } from "@/lib/admin/listing-form";

export type CreateListingState = {
  // Counts submissions. The form uses it as a React key, so after every submission
  // each field is rebuilt from `values` (this keeps dropdown choices too).
  attempt: number;
  // The text exactly as it was sent, so people never have to retype it.
  values: ListingFormValues;
  // One message per field that needs fixing.
  errors: ListingFormErrors;
  // A message about the whole form, for example "could not save". Null when all is well.
  // (When saving works, the person is sent to the listings page instead.)
  formError: string | null;
};

export const INITIAL_CREATE_LISTING_STATE: CreateListingState = {
  attempt: 0,
  values: EMPTY_LISTING_FORM,
  errors: {},
  formError: null,
};
