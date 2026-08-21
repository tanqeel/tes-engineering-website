import React from "react";

type BrandMarkProps = {
  compact?: boolean;
  iconOnly?: boolean;
  className?: string;
  tone?: "light" | "dark";
};

// Exact client-provided TES logo artwork. No custom redrawing, wordmark, or
// supplementary brand treatment is added around this supplied mark.
export const tesLogoUrl =
  "/manus-storage/tes-client-approved-logo-reference_eb4e9a52.png";

export default function BrandMark({
  compact = false,
  iconOnly = false,
  className = "",
}: BrandMarkProps) {
  const widthClass = iconOnly
    ? "w-10"
    : compact
      ? "w-24 sm:w-28"
      : "w-28 sm:w-32";

  return (
    <span className={`inline-flex shrink-0 ${widthClass} ${className}`}>
      <img
        className="h-auto w-full object-contain"
        src={tesLogoUrl}
        alt="Top Engineering Solutions"
      />
    </span>
  );
}
