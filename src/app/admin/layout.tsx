import type { Metadata } from "next";
import type { ReactNode } from "react";

// Nothing under /admin should ever appear in a search engine.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

// Admin pages depend on who is signed in.
export const dynamic = "force-dynamic";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return children;
}
