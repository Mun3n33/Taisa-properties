import Link from "next/link";
import { CATEGORY_LABELS, KIND_LABELS } from "@/lib/listings/labels";
import type { ListingFilters } from "@/lib/listings/queries";
import { LAND_CATEGORIES } from "@/lib/listings/types";

const labelClass = "text-sm font-medium text-foreground";
const fieldClass =
  "mt-1 block w-full rounded-md border border-input bg-card px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground";

// A plain HTML form that sends its values in the URL (GET). It needs no JavaScript,
// and a filtered page can be bookmarked or shared.
export function ListingFilterForm({ filters, counties }: { filters: ListingFilters; counties: string[] }) {
  return (
    <form
      method="get"
      action="/listings"
      role="search"
      aria-label="Filter listings"
      className="grid gap-4 rounded-2xl border border-border bg-card p-5 sm:grid-cols-2 lg:grid-cols-3"
    >
      <div className="sm:col-span-2 lg:col-span-3">
        <label htmlFor="q" className={labelClass}>Search</label>
        <input
          id="q"
          name="q"
          type="search"
          defaultValue={filters.q ?? ""}
          placeholder="Title, town or county"
          className={fieldClass}
        />
      </div>

      <div>
        <label htmlFor="kind" className={labelClass}>Type</label>
        <select id="kind" name="kind" defaultValue={filters.kind ?? ""} className={fieldClass}>
          <option value="">Any type</option>
          <option value="development">{KIND_LABELS.development}</option>
          <option value="parcel">{KIND_LABELS.parcel}</option>
        </select>
      </div>

      <div>
        <label htmlFor="county" className={labelClass}>County</label>
        <select id="county" name="county" defaultValue={filters.county ?? ""} className={fieldClass}>
          <option value="">Any county</option>
          {counties.map((county) => (
            <option key={county} value={county}>{county}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="category" className={labelClass}>Land category</label>
        <select id="category" name="category" defaultValue={filters.category ?? ""} className={fieldClass}>
          <option value="">Any category</option>
          {LAND_CATEGORIES.map((category) => (
            <option key={category} value={category}>{CATEGORY_LABELS[category]}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="maxPrice" className={labelClass}>Maximum price (KES)</label>
        <input
          id="maxPrice"
          name="maxPrice"
          type="number"
          min="0"
          step="any"
          inputMode="decimal"
          defaultValue={filters.maxPriceKes ?? ""}
          className={fieldClass}
        />
      </div>

      <div>
        <label htmlFor="minSize" className={labelClass}>Minimum size (acres)</label>
        <input
          id="minSize"
          name="minSize"
          type="number"
          min="0"
          step="any"
          inputMode="decimal"
          defaultValue={filters.minSizeAcres ?? ""}
          className={fieldClass}
        />
      </div>

      <div>
        <label htmlFor="sort" className={labelClass}>Sort by</label>
        <select id="sort" name="sort" defaultValue={filters.sort ?? ""} className={fieldClass}>
          <option value="">Default order</option>
          <option value="price-asc">Price, low to high</option>
          <option value="price-desc">Price, high to low</option>
        </select>
      </div>

      <div className="flex flex-wrap items-center gap-4 sm:col-span-2 lg:col-span-3">
        <button
          type="submit"
          className="rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
        >
          Apply filters
        </button>
        <Link href="/listings" className="text-sm font-medium text-primary underline underline-offset-4">
          Clear filters
        </Link>
      </div>
    </form>
  );
}
