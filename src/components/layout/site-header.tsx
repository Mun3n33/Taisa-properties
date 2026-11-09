import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { MainNav } from "@/components/layout/main-nav";
import { Container } from "@/components/layout/container";
import { siteConfig } from "@/lib/site-config";

export function SiteHeader() {
  return (
    <header className="border-b border-border bg-background">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link href="/" aria-label={`${siteConfig.name} home`}>
          <Logo size={36} />
        </Link>
        <MainNav items={siteConfig.mainNav} />
      </Container>
    </header>
  );
}
