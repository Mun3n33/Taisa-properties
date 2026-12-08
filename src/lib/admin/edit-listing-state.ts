import { EMPTY_LISTING_FORM } from "@/lib/admin/listing-form";
import type { CreateListingState } from "@/lib/admin/create-listing-state";

export type EditListingState = CreateListingState & {
  stale: boolean;
};

export const INITIAL_EDIT_LISTING_STATE: EditListingState = {
  attempt: 0,
  values: EMPTY_LISTING_FORM,
  errors: {},
  formError: null,
  stale: false,
};
