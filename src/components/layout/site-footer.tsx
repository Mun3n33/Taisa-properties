import { Logo } from "@/components/brand/logo";
import { Container } from "@/components/layout/container";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-muted">
      <Container className="flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
        <Logo size={32} />
        <div>
          <p className="text-sm text-muted-foreground">
            Contact details coming soon.
          </p>
          <p className="text-sm text-muted-foreground">© Taisa Properties</p>
        </div>
      </Container>
    </footer>
  );
}
