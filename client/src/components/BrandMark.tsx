import React from "react";

type BrandMarkProps = {
  compact?: boolean;
  className?: string;
  tone?: "light" | "dark";
};

export const tesLogoUrl = "/manus-storage/tes-logo-transparent-v2_2381ed84.png";

export default function BrandMark({
  compact = false,
  className = "",
  tone = "dark",
}: BrandMarkProps) {
  const nameColor =
    tone === "light" ? "text-[var(--tes-paper)]" : "text-[var(--tes-deep)]";
  const descriptorColor =
    tone === "light" ? "text-[var(--tes-ice)]" : "text-[oklch(0.33_0.035_226)]";
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span className="grid size-12 shrink-0 place-items-center overflow-hidden bg-transparent">
        <img
          className="size-full object-contain"
          src={tesLogoUrl}
          alt=""
          aria-hidden="true"
        />
      </span>
      {!compact && (
        <span className="leading-[0.9]">
          <span
            className={`block font-['Space_Grotesk'] text-[1.5rem] font-bold tracking-[-0.065em] ${nameColor}`}
          >
            TES
          </span>
          <span
            className={`mt-1.5 block whitespace-nowrap text-[0.54rem] font-bold tracking-[0.16em] ${descriptorColor}`}
          >
            TOP ENGINEERING SOLUTIONS
          </span>
        </span>
      )}
    </span>
  );
}
