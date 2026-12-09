import { Logo } from "@/components/brand/logo";
import { ButtonLink } from "@/components/common/button-link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";

export default function Home() {
  return (
    <Section className="flex flex-1 items-center">
      <Container>
        <div className="mx-auto max-w-3xl">
          <div className="rounded-2xl border border-border bg-card px-6 py-12 text-center shadow-sm sm:px-10 sm:py-16">
            <Logo size={176} showWordmark={false} className="mb-6" />
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-primary sm:text-sm">
              Land sales made simple
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl md:text-6xl">
              Taisa Properties
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7 md:text-lg">
              A new property experience is taking shape. This temporary page
              confirms that the project foundation is running successfully.
            </p>
            <div className="mt-8">
              <ButtonLink href="/listings">Browse sample listings</ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
