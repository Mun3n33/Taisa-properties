"use server";
// Everything an admin can DO. Each action re-checks who is asking; the database checks again.
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/admin/auth";
import { createSupabaseSessionClient, isAuthConfigured } from "@/lib/supabase/session";

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function signIn(formData: FormData) {
  if (!isAuthConfigured()) redirect("/admin/login");

  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  if (!email || !password || email.length > 254 || password.length > 1024) {
    redirect("/admin/login?error=invalid");
  }

  const supabase = await createSupabaseSessionClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    // The same message for a wrong email and a wrong password, so the form reveals nothing.
    if (error.status === 429) redirect("/admin/login?error=rate");
    if (error.code === "email_not_confirmed") redirect("/admin/login?error=unconfirmed");
    redirect("/admin/login?error=invalid");
  }
  redirect("/admin");
}

export async function signOut() {
  if (isAuthConfigured()) {
    const supabase = await createSupabaseSessionClient();
    await supabase.auth.signOut();
  }
  redirect("/admin/login");
}

// Publish a draft, or turn a published listing back into a draft.
export async function setPublicationStatus(formData: FormData) {
  await requireAdmin();

  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");
  if (!UUID_PATTERN.test(id) || (status !== "published" && status !== "draft")) {
    redirect("/admin/listings?error=invalid");
  }

  const supabase = await createSupabaseSessionClient();
  const { data, error } = await supabase
    .from("land_listings")
    .update({ publication_status: status })
    .eq("id", id)
    .select("id");
  // The database refuses the change for anyone who is not an admin: zero rows come back.
  if (error || !data || data.length === 0) redirect("/admin/listings?error=not-saved");

  redirect(`/admin/listings?saved=${status}`);
}
