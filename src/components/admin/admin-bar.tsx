import Link from "next/link";
import { signOut } from "@/app/admin/actions";
import { ROLE_LABELS, type Staff } from "@/lib/admin/auth";
import { Container } from "@/components/layout/container";

// The strip across the top of every signed-in admin page.
export function AdminBar({ staff }: { staff: Staff }) {
  return (
    <div className="border-b border-border bg-muted">
      <Container className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm">
        <nav aria-label="Admin" className="flex items-center gap-4">
          <span className="font-semibold text-foreground">Staff area</span>
          <Link href="/admin" className="font-medium text-primary underline-offset-4 hover:underline">
            Dashboard
          </Link>
          <Link href="/admin/listings" className="font-medium text-primary underline-offset-4 hover:underline">
            Listings
          </Link>
          {staff.role === "super_admin" && (
            <Link href="/admin/audit" className="font-medium text-primary underline-offset-4 hover:underline">
              Audit log
            </Link>
          )}
        </nav>
        <div className="flex items-center gap-3">
          <span className="text-muted-foreground">
            {staff.displayName ?? staff.email} ({ROLE_LABELS[staff.role]})
          </span>
          <form action={signOut}>
            <button
              type="submit"
              className="rounded-md border border-border bg-card px-3 py-1.5 font-medium text-foreground hover:bg-background"
            >
              Sign out
            </button>
          </form>
        </div>
      </Container>
    </div>
  );
}
