import { cn } from "@/lib/utils";

type LogoVariant = "brand" | "mono" | "inverse";

interface LogoMarkProps {
  className?: string;
  variant?: LogoVariant;
}

/**
 * EDUNOVA lettermark.
 * A geometric E built from a spine and three arms that grow outwards —
 * a nod to learning progress. Designed to work as a tile, favicon,
 * monochrome mark and Telegram avatar.
 */
export function LogoMark({ className, variant = "brand" }: LogoMarkProps) {
  const isBrand = variant === "brand";
  const barFill = isBrand || variant === "inverse" ? "#FFFFFF" : "currentColor";

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("size-9 shrink-0", className)}
      aria-hidden="true"
      focusable="false"
    >
      {isBrand ? (
        <>
          <rect width="40" height="40" rx="11" fill="#2563EB" />
          <path
            d="M0 11C0 4.925 4.925 0 11 0H29C35.075 0 40 4.925 40 11V13H0V11Z"
            fill="white"
            fillOpacity="0.08"
          />
          <rect x="0.5" y="0.5" width="39" height="39" rx="10.5" stroke="white" strokeOpacity="0.12" />
        </>
      ) : null}
      <rect x="10" y="9.5" width="4" height="21" rx="2" fill={barFill} />
      <rect x="16" y="9.5" width="8" height="4" rx="2" fill={barFill} />
      <rect x="16" y="18" width="10.5" height="4" rx="2" fill={barFill} />
      <rect x="16" y="26.5" width="13" height="4" rx="2" fill={barFill} />
    </svg>
  );
}

interface BrandProps {
  className?: string;
  markClassName?: string;
  wordmarkClassName?: string;
  variant?: LogoVariant;
  showWordmark?: boolean;
}

export function Brand({
  className,
  markClassName,
  wordmarkClassName,
  variant = "brand",
  showWordmark = true,
}: BrandProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 text-foreground", className)}>
      <LogoMark variant={variant} className={markClassName} />
      {showWordmark ? (
        <span
          className={cn(
            "text-[15px] font-semibold uppercase leading-none tracking-[0.18em]",
            wordmarkClassName,
          )}
        >
          EDUNOVA
        </span>
      ) : (
        <span className="sr-only">EDUNOVA</span>
      )}
    </span>
  );
}
