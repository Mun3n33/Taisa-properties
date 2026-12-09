import Image from "next/image";

type LogoProps = {
  size?: number;
  showWordmark?: boolean;
  className?: string;
};

// Displays the company logo, optionally paired with a separate site wordmark.
export function Logo({
  size = 40,
  showWordmark = true,
  className,
}: LogoProps) {
  return (
    <span
      className={["inline-flex items-center gap-3", className]
        .filter(Boolean)
        .join(" ")}
    >
      <Image
        src="/brand/localmark.png"
        alt={showWordmark ? "" : "Taisa Properties Limited logo"}
        width={size}
        height={size}
        loading="eager"
      />
      {showWordmark ? (
        <span className="font-semibold tracking-tight text-foreground">
          Taisa Properties
        </span>
      ) : null}
    </span>
  );
}
