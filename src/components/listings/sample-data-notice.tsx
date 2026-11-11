// Shown wherever sample listings appear, so they are never mistaken for real inventory.
export function SampleDataNotice() {
  return (
    <div
      role="note"
      className="rounded-xl border border-border bg-accent-soft px-4 py-3 text-sm text-accent-soft-foreground"
    >
      <strong className="font-semibold">Sample listings.</strong> These listings are examples used to build
      and test the site. They are not real inventory and cannot be bought.
    </div>
  );
}
