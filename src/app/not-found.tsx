import { ButtonLink } from "@/components/common/button-link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";

export default function NotFound() {
  return (
    <Section className="flex flex-1 items-center">
      <Container>
        <div className="mx-auto max-w-xl text-center">
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-primary">404</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Page not found
          </h1>
          <p className="mt-3 text-muted-foreground">
            The page you are looking for does not exist or has moved.
          </p>
          <ButtonLink href="/" className="mt-6">
            Back to home
          </ButtonLink>
        </div>
      </Container>
    </Section>
  );
}
