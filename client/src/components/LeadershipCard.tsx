import React from "react";

type LeadershipCardProps = {
  name: string;
  role: string;
  imageUrl: string;
  imageAlt: string;
  roleSummary: string;
  visionText: string;
  profileUrl: string;
};

export default function LeadershipCard({
  name,
  role,
  imageUrl,
  imageAlt,
  roleSummary,
  visionText,
  profileUrl,
}: LeadershipCardProps) {
  return (
    <article className="overflow-hidden border border-[oklch(0.25_0.025_246_/_0.16)] bg-[var(--tes-surface-soft)]">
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
        <p className="mt-3 text-xs leading-5 text-[oklch(0.37_0.035_246)]">
          {roleSummary}
        </p>
        <a
          className="mt-5 inline-flex text-[0.6rem] font-bold uppercase tracking-[0.12em] text-[var(--tes-deep)] underline decoration-[var(--tes-orange)] decoration-2 underline-offset-4 transition-colors hover:text-[var(--tes-cyan)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--tes-orange)]"
          href={profileUrl}
          target="_blank"
          rel="noreferrer"
        >
          Professional profile ↗
        </a>
        <div className="pointer-events-none absolute inset-0 flex translate-y-2 flex-col justify-end bg-[var(--tes-overlay)] px-6 py-6 opacity-0 transition-[opacity,transform] duration-200 ease-out group-hover/leadership:pointer-events-auto group-hover/leadership:translate-y-0 group-hover/leadership:opacity-100 group-focus/leadership:pointer-events-auto group-focus/leadership:translate-y-0 group-focus/leadership:opacity-100 group-focus-within/leadership:pointer-events-auto group-focus-within/leadership:translate-y-0 group-focus-within/leadership:opacity-100 motion-reduce:translate-y-0 motion-reduce:transition-none sm:px-7 sm:py-7">
          <p className="text-[0.58rem] font-bold uppercase tracking-[0.15em] text-[var(--tes-orange)]">
            TES leadership vision
          </p>
          <p className="mt-3 max-w-[24rem] text-sm leading-5 text-[var(--tes-on-surface)]">
            {visionText}
          </p>
          <a
            className="mt-5 inline-flex w-fit text-[0.62rem] font-bold uppercase tracking-[0.12em] text-[var(--tes-on-surface)] underline decoration-[var(--tes-orange)] decoration-2 underline-offset-4 transition-colors hover:text-[var(--tes-cyan)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--tes-orange)]"
            href={profileUrl}
            target="_blank"
            rel="noreferrer"
          >
            View LinkedIn profile ↗
          </a>
        </div>
      </div>
    </article>
  );
}
