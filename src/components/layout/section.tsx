import type { HTMLAttributes } from "react";

type SectionProps = HTMLAttributes<HTMLElement>;

// Provides consistent vertical spacing between future page sections.
export function Section({ className, ...props }: SectionProps) {
  return (
    <section
      className={["py-12 sm:py-16 lg:py-24", className]
        .filter(Boolean)
        .join(" ")}
      {...props}
    />
  );
}
