import type { ReactNode } from "react";
import { AdminBar } from "@/components/admin/admin-bar";
import { requireStaff } from "@/lib/admin/auth";

// Every page in this folder needs a signed-in staff member. (Pages check again themselves,
// because layouts are not re-run on every in-page navigation.)
export default async function ProtectedAdminLayout({ children }: { children: ReactNode }) {
  const staff = await requireStaff();
  return (
    <>
      <AdminBar staff={staff} />
      {children}
    </>
  );
}
