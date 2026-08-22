import React from "react";

type BrandMarkProps = {
  compact?: boolean;
  iconOnly?: boolean;
  className?: string;
  tone?: "light" | "dark";
};

type TesBrandSymbolProps = {
  className?: string;
  title?: string;
};

export function TesBrandSymbol({ className = "", title }: TesBrandSymbolProps) {
  return (
    <svg
      className={`tes-brand-symbol ${className}`}
      viewBox="0 0 88 72"
      fill="none"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      xmlns="http://www.w3.org/2000/svg"
    >
      {title ? <title>{title}</title> : null}
      <path
        d="M7 64V30L24 19V64M24 64V10L45 2V64M45 64V24L59 30V64"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M12 40H24M31 22H40M31 36H40M31 50H40M50 39H59"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M5 65H62M59 47C68 48 68 32 78 32M58 55C69 56 69 45 82 45M58 62C70 64 72 57 84 57"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <circle cx="79" cy="32" r="3.4" fill="currentColor" />
      <circle cx="83" cy="45" r="3.4" fill="currentColor" />
      <circle cx="85" cy="57" r="3.4" fill="currentColor" />
    </svg>
  );
}

export default function BrandMark({
  compact = false,
  iconOnly = false,
  className = "",
  tone = "dark",
}: BrandMarkProps) {
  const nameColor =
    tone === "light" ? "text-[var(--tes-paper)]" : "text-[var(--tes-deep)]";
  const descriptorColor =
    tone === "light" ? "text-[var(--tes-ice)]" : "text-[oklch(0.33_0.035_226)]";
  const symbolColor =
    tone === "light" ? "text-[var(--tes-cyan)]" : "text-[var(--tes-deep)]";
  const iconSize = iconOnly ? "w-9" : compact ? "w-11 sm:w-12" : "w-12 sm:w-14";

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <TesBrandSymbol className={`${iconSize} shrink-0 ${symbolColor}`} />
      {!iconOnly && (
        <span className="leading-none">
          <span
            className={`block font-['Space_Grotesk'] ${compact ? "text-[1.15rem]" : "text-[1.38rem]"} font-bold tracking-[-0.07em] ${nameColor}`}
          >
            TES
          </span>
          <span
            className={`mt-1.5 block whitespace-nowrap ${compact ? "text-[0.43rem]" : "text-[0.51rem]"} font-bold tracking-[0.17em] ${descriptorColor}`}
          >
            TOP ENGINEERING SOLUTIONS
          </span>
        </span>
      )}
    </span>
  );
}
