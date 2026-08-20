type BrandMarkProps = {
  compact?: boolean;
  className?: string;
};

export const tesLogoUrl = "/manus-storage/tes-official-logo_e04fe333.webp";

export default function BrandMark({
  compact = false,
  className = "",
}: BrandMarkProps) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <span className="grid size-11 shrink-0 place-items-center overflow-hidden rounded-md bg-white p-1 shadow-[0_10px_28px_oklch(0.04_0.02_246_/_0.25)]">
        <img
          className="size-full object-contain"
          src={tesLogoUrl}
          alt=""
          aria-hidden="true"
        />
      </span>
      {!compact && (
        <span className="leading-none">
          <span className="block font-['Space_Grotesk'] text-[0.73rem] font-bold tracking-[0.14em] text-[var(--tes-paper)]">
            TOP ENGINEERING
          </span>
          <span className="mt-1 block text-[0.6rem] font-bold tracking-[0.22em] text-[var(--tes-ice)]">
            SOLUTIONS
          </span>
        </span>
      )}
    </span>
  );
}
