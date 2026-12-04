import type { Metadata } from "next";
import Link from "next/link";
import { AuditEntryDetails } from "@/components/admin/audit-entry-details";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { requireSuperAdmin } from "@/lib/admin/auth";
import {
  AUDIT_ACTION_LABELS,
  AUDIT_PAGE_SIZE,
  AUDIT_TABLE_LABELS,
  formatAuditActor,
  getAuditEntries,
  getAuditListingTitles,
  parseAuditActionFilter,
  parseAuditPage,
  parseAuditTableFilter,
  shortAuditId,
  type AuditEntry,
} from "@/lib/admin/audit-log";
import { formatDateTime } from "@/lib/format";

export const metadata: Metadata = { title: "Audit log" };

type SearchParams = Record<string, string | string[] | undefined>;

function pageHref(page: number, table: string, action: string): string {
  const params = new URLSearchParams();
  if (table !== "all") params.set("table", table);
  if (action !== "all") params.set("action", action);
  if (page > 1) params.set("page", String(page));
  const query = params.toString();
  return query ? `/admin/audit?${query}` : "/admin/audit";
}

function recordLabel(entry: AuditEntry, titles: ReadonlyMap<string, string>): string {
  if (entry.tableName === "land_listings") {
    return titles.get(entry.recordId) || `Listing ${shortAuditId(entry.recordId)}`;
  }

  const plotNumber = entry.newValues?.plot_number ?? entry.oldValues?.plot_number;
  if (typeof plotNumber === "string" && plotNumber) return `Plot ${plotNumber}`;
  return `Plot ${shortAuditId(entry.recordId)}`;
}

export default async function AdminAuditPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  await requireSuperAdmin();
  const params = await searchParams;
  const filters = {
    table: parseAuditTableFilter(params.table),
    action: parseAuditActionFilter(params.action),
    page: parseAuditPage(params.page),
  };
  const { entries, count } = await getAuditEntries(filters);
  const listingTitles = await getAuditListingTitles(entries);
  const totalPages = Math.max(1, Math.ceil(count / AUDIT_PAGE_SIZE));
  const isPastLastPage = filters.page > totalPages;
  const isFiltered = filters.table !== "all" || filters.action !== "all";

  return (
    <Section>
      <Container>
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">Audit log</h1>
        <p className="mt-2 max-w-3xl text-muted-foreground">
          The database writes these entries, and this website cannot edit or remove them. This log covers listings and
          plots only; the database owner can still edit it in the SQL Editor. Changes made directly in the Supabase
          dashboard or SQL Editor are recorded without a person&apos;s name.
        </p>

        <form method="get" action="/admin/audit" className="mt-6 flex flex-wrap items-end gap-4 rounded-2xl border border-border bg-card p-4">
          <label className="min-w-40 text-sm font-medium text-foreground">
            Table
            <select
              name="table"
              defaultValue={filters.table}
              className="mt-1 block w-full rounded-md border border-input bg-card px-3 py-2 text-sm text-foreground"
            >
              <option value="all">All tables</option>
              <option value="land_listings">Listing</option>
              <option value="development_plots">Plot</option>
            </select>
          </label>
          <label className="min-w-40 text-sm font-medium text-foreground">
            Action
            <select
              name="action"
              defaultValue={filters.action}
              className="mt-1 block w-full rounded-md border border-input bg-card px-3 py-2 text-sm text-foreground"
            >
              <option value="all">All actions</option>
              <option value="insert">Added</option>
              <option value="update">Changed</option>
              <option value="delete">Removed</option>
            </select>
          </label>
          <button
            type="submit"
            className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary-hover"
          >
            Filter
          </button>
          <Link href="/admin/audit" className="text-sm font-medium text-primary underline-offset-4 hover:underline">
            Clear
          </Link>
        </form>

        <p className="mt-5 text-sm text-muted-foreground">
          Page {filters.page} of {totalPages} ({count} entries)
        </p>

        {isPastLastPage ? (
          <p role="status" className="mt-4 rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground">
            No entries on this page.{" "}
            <Link href={pageHref(1, filters.table, filters.action)} className="font-medium text-primary underline">
              Go to page 1
            </Link>
          </p>
        ) : count === 0 ? (
          <p role="status" className="mt-4 rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground">
            {isFiltered ? "No entries match the selected filters." : "No changes have been recorded yet."}
          </p>
        ) : (
          <div className="mt-4 max-w-full overflow-x-auto rounded-2xl border border-border bg-card">
            <table className="w-full min-w-[68rem] table-fixed text-left text-sm">
              <caption className="sr-only">Audit log entries</caption>
              <thead className="bg-muted text-muted-foreground">
                <tr>
                  <th scope="col" className="w-40 px-4 py-3 font-medium">When</th>
                  <th scope="col" className="w-52 px-4 py-3 font-medium">Who</th>
                  <th scope="col" className="w-40 px-4 py-3 font-medium">What</th>
                  <th scope="col" className="w-48 px-4 py-3 font-medium">Record</th>
                  <th scope="col" className="px-4 py-3 font-medium">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {entries.map((entry) => (
                  <tr key={entry.id}>
                    <td className="break-words px-4 py-3 align-top text-muted-foreground">
                      <time dateTime={entry.occurredAt}>{formatDateTime(entry.occurredAt)}</time>
                    </td>
                    <td className="break-words px-4 py-3 align-top text-foreground">
                      {formatAuditActor(entry.actorId, entry.actorRole)}
                    </td>
                    <td className="break-words px-4 py-3 align-top text-foreground">
                      {AUDIT_ACTION_LABELS[entry.action]} {AUDIT_TABLE_LABELS[entry.tableName]}
                    </td>
                    <td className="break-words px-4 py-3 align-top text-foreground">
                      {recordLabel(entry, listingTitles)}
                    </td>
                    <td className="break-words px-4 py-3 align-top text-foreground">
                      <AuditEntryDetails entry={entry} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <nav aria-label="Audit log pages" className="mt-5 flex items-center justify-between text-sm">
          {filters.page > 1 ? (
            <Link
              href={pageHref(filters.page - 1, filters.table, filters.action)}
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              Previous
            </Link>
          ) : (
            <span className="text-muted-foreground">Previous</span>
          )}
          {filters.page < totalPages ? (
            <Link
              href={pageHref(filters.page + 1, filters.table, filters.action)}
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              Next
            </Link>
          ) : (
            <span className="text-muted-foreground">Next</span>
          )}
        </nav>
      </Container>
    </Section>
  );
}
