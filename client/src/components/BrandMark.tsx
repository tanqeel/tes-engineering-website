import React from "react";

type BrandMarkProps = {
  compact?: boolean;
  iconOnly?: boolean;
  className?: string;
  tone?: "light" | "dark";
};

function TESMonogram({
  tone,
  showWordmark = true,
}: {
  tone: "light" | "dark";
  showWordmark?: boolean;
}) {
  const wordColor = tone === "light" ? "#F3F0E7" : "#0B1E29";
  return (
    <svg
      className="block h-auto w-full overflow-visible"
      viewBox={showWordmark ? "0 0 96 54" : "0 0 38 54"}
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <g stroke="#317D9B" strokeWidth="2.3" strokeLinecap="square">
        <path d="M5 43V24l12-9 12 9v19" />
        <path d="M17 15V5m-5 10V9m10 6V9" />
        <path d="M9 43V29h16v14" />
        <path d="M13 29v-7h8v7" />
        <path d="M5 43h27" />
        <path d="M30 17h8v26h-8" />
      </g>
      {showWordmark && (
        <text
          x="42"
          y="40"
          fill={wordColor}
          fontFamily="Arial, sans-serif"
          fontSize="25"
          fontWeight="800"
          letterSpacing="-1.6"
        >
          TES
        </text>
      )}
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

  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <span
        className={
          iconOnly
            ? "w-8 shrink-0"
            : compact
              ? "w-[4.35rem] shrink-0"
              : "w-[3.85rem] shrink-0"
        }
      >
        <TESMonogram tone={tone} showWordmark={!iconOnly} />
      </span>
      {!compact && !iconOnly && (
        <span className="leading-none">
          <span
            className={`block font-['Space_Grotesk'] text-[1.38rem] font-bold tracking-[-0.07em] ${nameColor}`}
          >
            TES
          </span>
          <span
            className={`mt-1.5 block whitespace-nowrap text-[0.51rem] font-bold tracking-[0.17em] ${descriptorColor}`}
          >
            TOP ENGINEERING SOLUTIONS
          </span>
        </span>
      )}
    </span>
  );
}
