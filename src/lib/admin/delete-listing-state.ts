export type DeleteListingState = {
  attempt: number;
  typedTitle: string;
  formError: string | null;
  stale: boolean;
};

export const INITIAL_DELETE_LISTING_STATE: DeleteListingState = {
  attempt: 0,
  typedTitle: "",
  formError: null,
  stale: false,
};
