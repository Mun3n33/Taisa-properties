// Finds a message for a key that came from the web address, such as ?saved=created.
// Only keys the table really contains count. Every JavaScript object also "inherits"
// names like "constructor" and "__proto__"; a plain lookup would return those, and
// showing them on the page would break it. Object.hasOwn() ignores inherited names.
export function lookupMessage(table: Record<string, string>, key: unknown): string | undefined {
  return typeof key === "string" && Object.hasOwn(table, key) ? table[key] : undefined;
}
