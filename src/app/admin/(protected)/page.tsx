import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ButtonLink } from "@/components/common/button-link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { requireStaff } from "@/lib/admin/auth";
import { getAdminListings, getPlotStatusCounts } from "@/lib/admin/listings";

export const metadata: Metadata = { title: "Admin dashboard" };

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="mt-1 text-3xl font-semibold tracking-tight text-foreground">{value}</dd>
    </div>
  );
}

function Group({
  title,
  children,
  gridClassName = "sm:grid-cols-2 lg:grid-cols-4",
}: {
  title: string;
  children: ReactNode;
  gridClassName?: string;
}) {
  return (
    <section className="mt-8">
      <h2 className="text-lg font-semibold tracking-tight text-foreground">{title}</h2>
      <dl className={`mt-3 grid gap-4 ${gridClassName}`}>{children}</dl>
    </section>
  );
}

export default async function AdminDashboardPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const staff = await requireStaff();
  const [listings, plots, params] = await Promise.all([getAdminListings(), getPlotStatusCounts(), searchParams]);

  const countBy = (status: string) => listings.filter((listing) => listing.publicationStatus === status).length;

  return (
    <Section>
      <Container>
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">Admin dashboard</h1>
        <p className="mt-2 text-muted-foreground">
          Signed in as {staff.email}. These figures come from the live database; nothing here is estimated.
        </p>

        {params.error === "read-only" && (
          <p role="alert" className="mt-6 rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground">
            Your account is read-only, so that action was not allowed.
          </p>
        )}
        {params.error === "super-admin-only" && (
          <p role="alert" className="mt-6 rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground">
            Only super admins can view the audit log.
          </p>
        )}

        <Group title="Listings" gridClassName="sm:grid-cols-2 lg:grid-cols-5">
          <Stat label="Total listings" value={listings.length} />
          <Stat label="Published" value={countBy("published")} />
          <Stat label="Drafts" value={countBy("draft")} />
          <Stat label="Archived" value={countBy("archived")} />
          <Stat label="Sample listings" value={listings.filter((listing) => listing.isSample).length} />
        </Group>

        <Group title="Plots in developments">
          <Stat label="Available" value={plots.available} />
          <Stat label="Reserved" value={plots.reserved} />
          <Stat label="Sold" value={plots.sold} />
        </Group>

        <div className="mt-8">
          <ButtonLink href="/admin/listings">Manage listings</ButtonLink>
        </div>
      </Container>
    </Section>
  );
}
