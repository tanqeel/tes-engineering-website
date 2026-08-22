import React from "react";

type BrandMarkProps = {
  compact?: boolean;
  iconOnly?: boolean;
  priority?: boolean;
  className?: string;
  tone?: "light" | "dark";
};

// Client-supplied building-and-connection logo. The derivative preserves the
// client artwork and removes only its supplied solid background for web use.
export const tesLogoUrl =
  "/manus-storage/tes-client-building-connection-transparent_17b631c1.png";
export const tesLogoDarkUrl =
  "/manus-storage/tes-client-building-connection-dark_735b322b.jpeg";
export const tesHeaderIconUrl = "/manus-storage/tes-header-icon_678a151f.webp";

export default function BrandMark({
  compact = false,
  iconOnly = false,
  priority = false,
  className = "",
  tone = "dark",
}: BrandMarkProps) {
  const nameColor =
    tone === "light" ? "text-[var(--tes-paper)]" : "text-[var(--tes-deep)]";
  const descriptorColor =
    tone === "light" ? "text-[var(--tes-ice)]" : "text-[oklch(0.33_0.035_226)]";
  const iconSize = iconOnly ? "w-9" : compact ? "w-11 sm:w-12" : "w-12 sm:w-14";
  const logoUrl =
    priority && tone === "dark"
      ? tesHeaderIconUrl
      : tone === "light"
        ? tesLogoDarkUrl
        : tesLogoUrl;

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span className={`${iconSize} shrink-0`}>
        <img
          className="block h-auto w-full object-contain"
          src={logoUrl}
          alt=""
          aria-hidden="true"
          width="192"
          height="192"
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding={priority ? "sync" : "async"}
        />
      </span>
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
