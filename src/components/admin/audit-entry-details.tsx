import { formatAuditValue, type AuditEntry } from "@/lib/admin/audit-log";

function AuditValue({ value }: { value: unknown }) {
  return (
    <pre className="max-h-40 max-w-80 overflow-auto whitespace-pre-wrap break-words rounded-lg bg-muted p-2 text-xs text-foreground">
      {formatAuditValue(value)}
    </pre>
  );
}

export function AuditEntryDetails({ entry }: { entry: AuditEntry }) {
  if (entry.action === "update") {
    const fields = entry.changedFields ?? [];
    return (
      <details className="min-w-24">
        <summary className="cursor-pointer font-medium text-primary">Details</summary>
        {fields.length > 0 ? (
          <dl className="mt-3 space-y-3">
            {fields.map((field) => (
              <div key={field}>
                <dt className="font-medium text-foreground">{field}</dt>
                <dd className="mt-1 space-y-2">
                  <div>
                    <span className="text-xs text-muted-foreground">Old</span>
                    <AuditValue value={entry.oldValues?.[field] ?? null} />
                  </div>
                  <div>
                    <span className="text-xs text-muted-foreground">New</span>
                    <AuditValue value={entry.newValues?.[field] ?? null} />
                  </div>
                </dd>
              </div>
            ))}
          </dl>
        ) : (
          <p className="mt-3 text-muted-foreground">No changed fields were stored.</p>
        )}
      </details>
    );
  }

  const values = entry.action === "insert" ? entry.newValues : entry.oldValues;
  const fields = Object.entries(values ?? {});

  return (
    <details className="min-w-24">
      <summary className="cursor-pointer font-medium text-primary">Details</summary>
      {fields.length > 0 ? (
        <dl className="mt-3 space-y-3">
          {fields.map(([field, value]) => (
            <div key={field}>
              <dt className="font-medium text-foreground">{field}</dt>
              <dd className="mt-1">
                <AuditValue value={value} />
              </dd>
            </div>
          ))}
        </dl>
      ) : (
        <p className="mt-3 text-muted-foreground">No field values were stored.</p>
      )}
    </details>
  );
}
