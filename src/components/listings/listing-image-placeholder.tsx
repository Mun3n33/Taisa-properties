// Stand-in for a listing photo until real images exist (Phase 4).
export function ListingImagePlaceholder() {
  return (
    <div className="flex aspect-[16/9] items-center justify-center bg-muted text-primary/30" aria-hidden="true">
      <svg viewBox="0 0 64 40" className="h-16 w-auto" fill="currentColor">
        <path d="M0 40V28l14-12 12 10 14-18 24 22v10z" />
      </svg>
    </div>
  );
}
