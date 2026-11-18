import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { getAdminState } from "@/lib/admin/auth";
import { signIn, signOut } from "../actions";

export const metadata: Metadata = { title: "Staff sign-in" };

const ERROR_MESSAGES: Record<string, string> = {
  invalid: "Invalid email or password.",
  rate: "Too many attempts. Wait a few minutes and try again.",
  unconfirmed:
    "This account's email address has not been confirmed. Confirm the user in the Supabase dashboard.",
};

const labelClass = "text-sm font-medium text-foreground";
const fieldClass =
  "mt-1 block w-full rounded-md border border-input bg-card px-3 py-2 text-sm text-foreground";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const state = await getAdminState();
  if (state.kind === "staff") redirect("/admin");

  const { error } = await searchParams;
  const message = typeof error === "string" ? ERROR_MESSAGES[error] : undefined;

  return (
    <Section>
      <Container>
        <div className="mx-auto max-w-md">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">Staff sign-in</h1>

          {state.kind === "not-configured" && (
            <div
              role="note"
              className="mt-6 rounded-xl border border-border bg-accent-soft px-4 py-3 text-sm text-accent-soft-foreground"
            >
              Admin sign-in is not set up in this environment. Add the Supabase settings from
              .env.example to .env.local to enable it.
            </div>
          )}

          {state.kind === "no-access" && (
            <div className="mt-6 space-y-4">
              <p role="alert" className="rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground">
                This account ({state.email}) is signed in but does not have staff access. Ask the site
                owner to add it.
              </p>
              <form action={signOut}>
                <button
                  type="submit"
                  className="rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary-hover"
                >
                  Sign out
                </button>
              </form>
            </div>
          )}

          {state.kind === "signed-out" && (
            <>
              <p className="mt-2 text-muted-foreground">For Taisa Properties staff only.</p>
              {message && (
                <p role="alert" className="mt-6 rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground">
                  {message}
                </p>
              )}
              <form action={signIn} className="mt-6 space-y-4">
                <div>
                  <label htmlFor="email" className={labelClass}>Email</label>
                  <input id="email" name="email" type="email" required autoComplete="email" className={fieldClass} />
                </div>
                <div>
                  <label htmlFor="password" className={labelClass}>Password</label>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    required
                    autoComplete="current-password"
                    className={fieldClass}
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
                >
                  Sign in
                </button>
              </form>
            </>
          )}
        </div>
      </Container>
    </Section>
  );
}
