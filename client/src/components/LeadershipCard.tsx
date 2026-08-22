import React from "react";

type LeadershipCardProps = {
  name: string;
  role: string;
  imageUrl: string;
  imageAlt: string;
  focusText: string;
};

export default function LeadershipCard({
  name,
  role,
  imageUrl,
  imageAlt,
  focusText,
}: LeadershipCardProps) {
  return (
    <article className="overflow-hidden border border-[oklch(0.25_0.025_246_/_0.16)] bg-[var(--tes-paper)]">
      <div className="aspect-[1.08] overflow-hidden bg-[oklch(0.88_0.018_90)]">
        <img
          className="size-full object-cover object-center grayscale-[0.08]"
          src={imageUrl}
          alt={imageAlt}
          loading="lazy"
        />
      </div>
      <div
        tabIndex={0}
        aria-label={`TES leadership focus for ${name}`}
        className="group/leadership relative overflow-hidden p-6 outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-[var(--tes-orange)] focus-visible:ring-inset sm:p-7"
      >
        <p className="text-[0.62rem] font-bold tracking-[0.14em] text-[var(--tes-cyan)]">
          {role.toUpperCase()}
        </p>
        <h3 className="mt-5 font-['Space_Grotesk'] text-3xl font-semibold tracking-[-0.05em] text-[var(--tes-deep)]">
          {name}
        </h3>
        <div className="pointer-events-none absolute inset-0 flex translate-y-2 flex-col justify-end bg-[var(--tes-deep)] px-6 py-6 opacity-0 transition-[opacity,transform] duration-200 ease-out group-hover/leadership:translate-y-0 group-hover/leadership:opacity-100 group-focus/leadership:translate-y-0 group-focus/leadership:opacity-100 motion-reduce:translate-y-0 motion-reduce:transition-none sm:px-7 sm:py-7">
          <p className="text-[0.58rem] font-bold uppercase tracking-[0.15em] text-[var(--tes-orange)]">
            TES leadership focus
          </p>
          <p className="mt-3 max-w-[24rem] text-sm leading-5 text-[var(--tes-paper)]">
            {focusText}
          </p>
        </div>
      </div>
    </article>
  );
}
