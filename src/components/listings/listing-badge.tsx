import type { ReactNode } from "react";

type Tone = "sample" | "neutral" | "available" | "reserved" | "sold";

// Meaning is always in the text; colour only supports it.
const toneClasses: Record<Tone, string> = {
  sample: "bg-accent-soft text-accent-soft-foreground",
  neutral: "bg-muted text-muted-foreground",
  available: "bg-primary/10 text-primary",
  reserved: "border border-accent bg-card text-accent",
  sold: "bg-muted text-muted-foreground",
};

export function ListingBadge({ tone = "neutral", children }: { tone?: Tone; children: ReactNode }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${toneClasses[tone]}`}
    >
      {children}
    </span>
  );
}
