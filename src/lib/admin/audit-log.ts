import { ROLE_LABELS } from "./auth";
import { createSupabaseSessionClient } from "@/lib/supabase/session";

export type AuditTable = "land_listings" | "development_plots";
export type AuditAction = "insert" | "update" | "delete";
export type AuditTableFilter = "all" | AuditTable;
export type AuditActionFilter = "all" | AuditAction;

export type AuditEntry = {
  id: number;
  occurredAt: string;
  tableName: AuditTable;
  recordId: string;
  action: AuditAction;
  actorId: string | null;
  actorRole: string | null;
  changedFields: string[] | null;
  oldValues: Record<string, unknown> | null;
  newValues: Record<string, unknown> | null;
};

export type AuditEntriesFilters = {
  page: number;
  table: AuditTableFilter;
  action: AuditActionFilter;
};

export type AuditEntriesResult = {
  entries: AuditEntry[];
  count: number;
};

type AuditLogRow = {
  id: number;
  occurred_at: string;
  table_name: AuditTable;
  record_id: string;
  action: AuditAction;
  actor_id: string | null;
  actor_role: string | null;
  changed_fields: string[] | null;
  old_values: Record<string, unknown> | null;
  new_values: Record<string, unknown> | null;
};

export const AUDIT_PAGE_SIZE = 25;

export const AUDIT_TABLE_LABELS: Record<AuditTable, string> = {
  land_listings: "Listing",
  development_plots: "Plot",
};

export const AUDIT_ACTION_LABELS: Record<AuditAction, string> = {
  insert: "Added",
  update: "Changed",
  delete: "Removed",
};

export function auditEntryWhatLabel(
  entry: Pick<AuditEntry, "action" | "tableName" | "changedFields" | "oldValues" | "newValues">,
): string {
  if (
    entry.tableName === "land_listings" &&
    entry.action === "update" &&
    entry.changedFields?.includes("publication_status")
  ) {
    const oldStatus = entry.oldValues?.publication_status;
    const newStatus = entry.newValues?.publication_status;
    if ((oldStatus === "draft" || oldStatus === "published") && newStatus === "archived") {
      return "Archived Listing";
    }
    if (oldStatus === "archived" && newStatus === "draft") {
      return "Unarchived Listing";
    }
  }

  return `${AUDIT_ACTION_LABELS[entry.action]} ${AUDIT_TABLE_LABELS[entry.tableName]}`;
}

export function removedListingTitles(
  rows: Array<{ record_id: string; old_values?: Record<string, unknown> | null }>,
): Map<string, string> {
  const titles = new Map<string, string>();
  for (const row of rows) {
    const title = row.old_values?.title;
    if (typeof title !== "string" || title.trim().length === 0 || titles.has(row.record_id)) continue;
    titles.set(row.record_id, `${title} (removed)`);
  }
  return titles;
}

export function auditPageHref(page: number, table: AuditTableFilter, action: AuditActionFilter): string {
  const params = new URLSearchParams();
  if (table !== "all") params.set("table", table);
  if (action !== "all") params.set("action", action);
  if (page > 1) params.set("page", String(page));
  const query = params.toString();
  return query ? `/admin/audit?${query}` : "/admin/audit";
}

export function parseAuditPage(value: unknown): number {
  const candidate = Array.isArray(value) ? value[0] : value;
  if (typeof candidate !== "string" || !/^\d+$/.test(candidate)) return 1;

  const page = Number(candidate);
  const start = (page - 1) * AUDIT_PAGE_SIZE;
  return Number.isSafeInteger(page) && page > 0 && Number.isSafeInteger(start) ? page : 1;
}

export function parseAuditTableFilter(value: unknown): AuditTableFilter {
  if (value === "land_listings" || value === "development_plots") return value;
  return "all";
}

export function parseAuditActionFilter(value: unknown): AuditActionFilter {
  if (value === "insert" || value === "update" || value === "delete") return value;
  return "all";
}

export function formatAuditValue(value: unknown): string {
  if (value === null) return "(empty)";
  if (typeof value === "object") return JSON.stringify(value);
  return String(value);
}

export function shortAuditId(id: string): string {
  return id.slice(0, 8);
}

export function formatAuditActor(actorId: string | null, actorRole: unknown): string {
  if (!actorId) return "Outside the website (for example the Supabase dashboard)";

  const roleLabel =
    actorRole === "super_admin" || actorRole === "admin" || actorRole === "viewer"
      ? ROLE_LABELS[actorRole]
      : "Unknown role";
  return `${roleLabel} user ${shortAuditId(actorId)}`;
}

export async function getAuditEntries(filters: AuditEntriesFilters): Promise<AuditEntriesResult> {
  const supabase = await createSupabaseSessionClient();
  const start = (filters.page - 1) * AUDIT_PAGE_SIZE;
  let query = supabase
    .from("audit_logs")
    .select(
      "id, occurred_at, table_name, record_id, action, actor_id, actor_role, changed_fields, old_values, new_values",
      { count: "exact" },
    )
    .order("id", { ascending: false })
    .range(start, start + AUDIT_PAGE_SIZE - 1);

  if (filters.table !== "all") query = query.eq("table_name", filters.table);
  if (filters.action !== "all") query = query.eq("action", filters.action);

  const { data, error, count } = await query;
  if (error?.code === "PGRST103") return { entries: [], count: count ?? 0 };
  if (error) throw new Error(`Could not load audit log: ${error.message}`);

  return {
    entries: ((data ?? []) as unknown as AuditLogRow[]).map((row) => ({
      id: row.id,
      occurredAt: row.occurred_at,
      tableName: row.table_name,
      recordId: row.record_id,
      action: row.action,
      actorId: row.actor_id,
      actorRole: row.actor_role,
      changedFields: row.changed_fields,
      oldValues: row.old_values,
      newValues: row.new_values,
    })),
    count: count ?? 0,
  };
}

type ListingTitleRow = {
  id: string;
  title: string;
};

export async function getAuditListingTitles(entries: AuditEntry[]): Promise<Map<string, string>> {
  const ids = [
    ...new Set(entries.filter((entry) => entry.tableName === "land_listings").map((entry) => entry.recordId)),
  ];
  if (ids.length === 0) return new Map();

  const titles = new Map<string, string>();
  try {
    const supabase = await createSupabaseSessionClient();
    const { data, error } = await supabase.from("land_listings").select("id, title").in("id", ids);
    if (error) {
      console.error("getAuditListingTitles: query failed", error.code, error.message);
      return titles;
    }

    const rows = (data ?? []) as unknown as ListingTitleRow[];
    for (const row of rows) titles.set(row.id, row.title);

    const missingIds = ids.filter((id) => !titles.has(id));
    if (missingIds.length === 0) return titles;

    const { data: removedRows, error: removedError } = await supabase
      .from("audit_logs")
      .select("record_id, old_values")
      .eq("table_name", "land_listings")
      .eq("action", "delete")
      .in("record_id", missingIds)
      .order("id", { ascending: true });
    if (removedError) {
      console.error("getAuditListingTitles: removed-title query failed", removedError.code, removedError.message);
      return titles;
    }

    const removedTitles = removedListingTitles(
      (removedRows ?? []) as unknown as Array<{
        record_id: string;
        old_values?: Record<string, unknown> | null;
      }>,
    );
    for (const [id, title] of removedTitles) {
      if (!titles.has(id)) titles.set(id, title);
    }
    return titles;
  } catch (error) {
    console.error("getAuditListingTitles: query threw", error);
    return titles;
  }
}
