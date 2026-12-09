"use server";
// Everything an admin can DO. Each action re-checks who is asking; the database checks again.
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/admin/auth";
import { getAdminListingForEdit, type AdminListingForEdit } from "@/lib/admin/listings";
import { createSupabaseSessionClient, isAuthConfigured } from "@/lib/supabase/session";
import { isUuid } from "@/lib/admin/uuid";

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
  if (!isUuid(id) || (status !== "published" && status !== "draft")) {
    redirect("/admin/listings?error=invalid");
  }

  const supabase = await createSupabaseSessionClient();
  const { data, error } = await supabase
    .from("land_listings")
    .update({ publication_status: status })
    .eq("id", id)
    .in("publication_status", ["draft", "published"])
    .select("id");
  // The database refuses the change for anyone who is not an admin: zero rows come back.
  if (error || !data || data.length === 0) redirect("/admin/listings?error=not-saved");

  redirect(`/admin/listings?saved=${status}`);
}

async function updateListingArchiveStatus(
  id: string,
  loadedAt: string,
  status: "archived" | "draft",
) {
  let saved = false;

  try {
    const supabase = await createSupabaseSessionClient();
    const update = supabase
      .from("land_listings")
      .update({ publication_status: status })
      .eq("id", id)
      .eq("updated_at", loadedAt)
      .eq("is_sample", false);
    const result =
      status === "archived"
        ? await update.in("publication_status", ["draft", "published"]).select("id")
        : await update.eq("publication_status", "archived").select("id");

    if (result.error) {
      console.error(`updateListingArchiveStatus: ${status} update failed`, result.error.code, result.error.message);
    } else {
      saved = result.data?.length === 1;
    }
  } catch (caught) {
    console.error(`updateListingArchiveStatus: ${status} update threw`, caught);
  }

  if (saved) {
    redirect(`/admin/listings?saved=${status === "archived" ? "archived" : "restored"}`);
  }

  let listing: AdminListingForEdit | null;
  try {
    listing = await getAdminListingForEdit(id);
  } catch (caught) {
    console.error(`updateListingArchiveStatus: could not reload listing after ${status} update`, caught);
    redirect("/admin/listings?error=not-saved");
  }

  if (!listing) redirect("/admin/listings?error=not-saved");
  if (listing.updated_at !== loadedAt) redirect("/admin/listings?error=stale");
  if (listing.is_sample) redirect("/admin/listings?error=sample-protected");
  redirect("/admin/listings?error=not-saved");
}

export async function archiveListing(formData: FormData) {
  await requireAdmin();

  const id = formData.get("id");
  const loadedAt = formData.get("loadedAt");
  if (
    typeof id !== "string" ||
    !isUuid(id) ||
    typeof loadedAt !== "string" ||
    loadedAt.length === 0 ||
    loadedAt.length > 64
  ) {
    redirect("/admin/listings?error=invalid");
  }

  await updateListingArchiveStatus(id, loadedAt, "archived");
}

export async function restoreListing(formData: FormData) {
  await requireAdmin();

  const id = formData.get("id");
  const loadedAt = formData.get("loadedAt");
  if (
    typeof id !== "string" ||
    !isUuid(id) ||
    typeof loadedAt !== "string" ||
    loadedAt.length === 0 ||
    loadedAt.length > 64
  ) {
    redirect("/admin/listings?error=invalid");
  }

  await updateListingArchiveStatus(id, loadedAt, "draft");
}
