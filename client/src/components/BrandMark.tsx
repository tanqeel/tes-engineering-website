import React from "react";

export const TES_CLIENT_LOGO_SRC =
  "/manus-storage/tes-header-icon_f8bd32a1.webp";

type BrandMarkProps = {
  compact?: boolean;
  iconOnly?: boolean;
  className?: string;
  tone?: "light" | "dark";
  iconClassName?: string;
  priority?: boolean;
};

export default function BrandMark({
  compact = false,
  iconOnly = false,
  className = "",
  tone = "dark",
  iconClassName = "",
  priority = false,
}: BrandMarkProps) {
  const nameColor =
    tone === "light" ? "text-[var(--tes-on-surface)]" : "text-[var(--tes-deep)]";
  const descriptorColor =
    tone === "light" ? "text-[var(--tes-muted)]" : "text-[oklch(0.33_0.035_226)]";
  const iconSize = iconOnly ? "w-9" : compact ? "w-11 sm:w-12" : "w-12 sm:w-14";

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <img
        className={`shrink-0 object-contain ${iconSize} ${iconClassName}`}
        src={TES_CLIENT_LOGO_SRC}
        width={80}
        height={80}
        alt={iconOnly ? "Top Engineering Solutions logo" : ""}
        aria-hidden={iconOnly ? undefined : true}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="sync"
      />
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
