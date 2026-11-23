"use client";

// The "Add listing" form (CR-11). It keeps what you typed, and shows a message under
// each field that needs fixing. It only calls the server action; the server decides.
import Link from "next/link";
import { useActionState, useState, type ReactNode } from "react";
import { createListing } from "@/app/admin/listing-actions";
import {
  INITIAL_CREATE_LISTING_STATE,
  type CreateListingState,
} from "@/lib/admin/create-listing-state";
import { LIMITS, type ListingFormField } from "@/lib/admin/listing-form";
import { CATEGORY_LABELS, KIND_LABELS, STATUS_LABELS } from "@/lib/listings/labels";
import { LAND_CATEGORIES, type PlotStatus } from "@/lib/listings/types";

const PARCEL_STATUSES: PlotStatus[] = ["available", "reserved", "sold"];

const FIELD_LABELS: Record<ListingFormField, string> = {
  kind: "Type",
  title: "Title",
  summary: "Summary",
  description: "Description",
  county: "County",
  town: "Town",
  category: "Land category",
  sizeAcres: "Size (acres)",
  priceKes: "Price (KES)",
  parcelStatus: "Status",
};

const labelClass = "text-sm font-medium text-foreground";
const hintClass = "mt-1 text-xs text-muted-foreground";
const errorClass = "mt-1 text-sm font-medium text-foreground";
const baseFieldClass =
  "mt-1 block w-full rounded-md border bg-card px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground";

function inputClass(error: string | undefined) {
  return `${baseFieldClass} ${error ? "border-accent" : "border-input"}`;
}

// Tells screen readers which hint and error belong to a field.
function describedBy(id: string, hasHint: boolean, error: string | undefined) {
  const ids = [hasHint ? `${id}-hint` : "", error ? `${id}-error` : ""].filter(Boolean).join(" ");
  return ids || undefined;
}

// A label, the input, an optional hint, and an error message. The word "Error" is in the
// text, so the meaning never depends on colour alone.
function Field({
  id,
  label,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      {children}
      {hint && (
        <p id={`${id}-hint`} className={hintClass}>
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className={errorClass}>
          Error: {error}
        </p>
      )}
    </div>
  );
}

function TextField({
  id,
  label,
  hint,
  error,
  defaultValue,
  maxLength,
  inputMode,
  rows,
}: {
  id: ListingFormField;
  label: string;
  hint?: string;
  error?: string;
  defaultValue: string;
  maxLength?: number;
  inputMode?: "decimal" | "numeric";
  rows?: number; // when set, a multi-line box is shown
}) {
  const common = {
    id,
    name: id,
    defaultValue,
    maxLength,
    required: true,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy(id, Boolean(hint), error),
    className: inputClass(error),
  };
  return (
    <Field id={id} label={label} hint={hint} error={error}>
      {rows ? <textarea rows={rows} {...common} /> : <input type="text" inputMode={inputMode} {...common} />}
    </Field>
  );
}

function SelectField({
  id,
  label,
  hint,
  error,
  defaultValue,
  options,
  placeholder,
  onChange,
}: {
  id: ListingFormField;
  label: string;
  hint?: string;
  error?: string;
  defaultValue: string;
  options: { value: string; label: string }[];
  placeholder?: string;
  onChange?: (value: string) => void;
}) {
  return (
    <Field id={id} label={label} hint={hint} error={error}>
      <select
        id={id}
        name={id}
        defaultValue={defaultValue}
        required
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, Boolean(hint), error)}
        className={inputClass(error)}
        onChange={onChange ? (event) => onChange(event.target.value) : undefined}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </Field>
  );
}

// All the fields. The form gives this component a new key after every submission, so it is
// rebuilt from the values the server sent back (React would otherwise reset the dropdowns).
function FormFields({ state }: { state: CreateListingState }) {
  const { values, errors } = state;

  // Only used to show or hide the parcel fields; the dropdown itself is a normal HTML field.
  const [kind, setKind] = useState(values.kind === "development" ? "development" : "parcel");
  const isParcel = kind === "parcel";

  return (
    <div className="space-y-5">
      <SelectField
        id="kind"
        label="Type"
        hint={
          isParcel
            ? "A single piece of land that is not part of a development."
            : "Land divided into plots. Plots are added later, and each plot has its own size and price."
        }
        error={errors.kind}
        defaultValue={values.kind === "development" ? "development" : "parcel"}
        options={[
          { value: "parcel", label: KIND_LABELS.parcel },
          { value: "development", label: KIND_LABELS.development },
        ]}
        onChange={setKind}
      />

      <TextField
        id="title"
        label="Title"
        hint={`${LIMITS.title.min} to ${LIMITS.title.max} characters.`}
        error={errors.title}
        defaultValue={values.title}
        maxLength={LIMITS.title.max}
      />
      <TextField
        id="summary"
        label="Summary"
        hint={`One or two sentences for the listing card. ${LIMITS.summary.min} to ${LIMITS.summary.max} characters.`}
        error={errors.summary}
        defaultValue={values.summary}
        maxLength={LIMITS.summary.max}
        rows={3}
      />
      <TextField
        id="description"
        label="Description"
        hint={`${LIMITS.description.min} to ${LIMITS.description.max} characters.`}
        error={errors.description}
        defaultValue={values.description}
        maxLength={LIMITS.description.max}
        rows={8}
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          id="county"
          label="County"
          error={errors.county}
          defaultValue={values.county}
          maxLength={LIMITS.place.max}
        />
        <TextField
          id="town"
          label="Town"
          error={errors.town}
          defaultValue={values.town}
          maxLength={LIMITS.place.max}
        />
      </div>

      <SelectField
        id="category"
        label="Land category"
        error={errors.category}
        defaultValue={values.category}
        placeholder="Choose a category"
        options={LAND_CATEGORIES.map((category) => ({
          value: category,
          label: CATEGORY_LABELS[category],
        }))}
      />

      {/* Parcel-only fields. While Development is chosen they are hidden and switched off, so
          they are not sent, but what you typed is kept if you switch back. */}
      <fieldset hidden={!isParcel} disabled={!isParcel} className="min-w-0">
        <legend className="text-sm font-semibold text-foreground">Parcel details</legend>
        <div className="mt-3 grid gap-5 sm:grid-cols-2">
          <TextField
            id="sizeAcres"
            label="Size (acres)"
            hint="For example 2.5. Up to 3 decimals."
            error={errors.sizeAcres}
            defaultValue={values.sizeAcres}
            inputMode="decimal"
          />
          <TextField
            id="priceKes"
            label="Price (KES)"
            hint="Whole Kenyan shillings, for example 2500000."
            error={errors.priceKes}
            defaultValue={values.priceKes}
            inputMode="numeric"
          />
          <SelectField
            id="parcelStatus"
            label="Status"
            error={errors.parcelStatus}
            defaultValue={values.parcelStatus || "available"}
            options={PARCEL_STATUSES.map((status) => ({
              value: status,
              label: STATUS_LABELS[status],
            }))}
          />
        </div>
      </fieldset>
    </div>
  );
}

export function ListingCreateForm() {
  const [state, formAction, pending] = useActionState(createListing, INITIAL_CREATE_LISTING_STATE);

  const problems = (Object.keys(state.errors) as ListingFormField[]).flatMap((field) => {
    const message = state.errors[field];
    return message ? [{ field, message }] : [];
  });

  // noValidate: the server does all the checking, so the messages are always the same ones.
  return (
    <form action={formAction} noValidate className="space-y-6">
      {problems.length > 0 && (
        <div role="alert" className="rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground">
          <p className="font-medium">
            {problems.length === 1 ? "1 thing needs" : `${problems.length} things need`} fixing:
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {problems.map(({ field, message }) => (
              <li key={field}>
                <a href={`#${field}`} className="underline underline-offset-4">
                  {FIELD_LABELS[field]}
                </a>
                : {message}
              </li>
            ))}
          </ul>
        </div>
      )}

      {state.formError && (
        <p role="alert" className="rounded-xl border border-border bg-card px-4 py-3 text-sm font-medium text-foreground">
          Error: {state.formError}
        </p>
      )}

      <FormFields key={state.attempt} state={state} />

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
