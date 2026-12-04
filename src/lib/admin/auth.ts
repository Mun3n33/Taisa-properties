// Who is signed in, and what may they do? Every admin page and action calls these.
// getUser() asks the Auth server, so a deleted or disabled account is refused immediately.
import { cache } from "react";
import { redirect } from "next/navigation";
import { createSupabaseSessionClient, isAuthConfigured } from "@/lib/supabase/session";

export type StaffRole = "super_admin" | "admin" | "viewer";

export const ROLE_LABELS: Record<StaffRole, string> = {
  super_admin: "Super admin",
  admin: "Admin",
  viewer: "Viewer (read-only)",
};

export type Staff = {
  id: string;
  email: string | null;
  role: StaffRole;
  displayName: string | null;
};

export type AdminState =
  | { kind: "not-configured" }
  | { kind: "signed-out" }
  | { kind: "no-access"; email: string | null }
  | { kind: "staff"; staff: Staff };

function isStaffRole(value: unknown): value is StaffRole {
  return value === "super_admin" || value === "admin" || value === "viewer";
}

// cache() means the checks run once per page view, however many components ask.
export const getAdminState = cache(async (): Promise<AdminState> => {
  if (!isAuthConfigured()) return { kind: "not-configured" };

  const supabase = await createSupabaseSessionClient();
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) return { kind: "signed-out" };

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("role, display_name")
    .eq("id", data.user.id)
    .maybeSingle();
  if (profileError) {
    throw new Error(`Could not check staff access: ${profileError.message}. Has the CR-10 SQL been run?`);
  }
  if (!profile || !isStaffRole(profile.role)) {
    return { kind: "no-access", email: data.user.email ?? null };
  }
  return {
    kind: "staff",
    staff: {
      id: data.user.id,
      email: data.user.email ?? null,
      role: profile.role,
      displayName: profile.display_name ?? null,
    },
  };
});

// Any staff member (viewer, admin or super admin). Everyone else goes to the login page.
export async function requireStaff(): Promise<Staff> {
  const state = await getAdminState();
  if (state.kind !== "staff") redirect("/admin/login");
  return state.staff;
}

// Staff who may change data. Viewers are sent back with a message.
export async function requireAdmin(): Promise<Staff> {
  const staff = await requireStaff();
  if (staff.role === "viewer") redirect("/admin?error=read-only");
  return staff;
}

export async function requireSuperAdmin(): Promise<Staff> {
  const staff = await requireStaff();
  if (staff.role !== "super_admin") redirect("/admin?error=super-admin-only");
  return staff;
}
