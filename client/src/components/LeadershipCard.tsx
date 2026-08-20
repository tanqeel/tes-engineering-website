import React from "react";

type LeadershipCardProps = {
  name: string;
  role: string;
  imageUrl: string;
  imageAlt: string;
};

export default function LeadershipCard({
  name,
  role,
  imageUrl,
  imageAlt,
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
      <div className="p-6 sm:p-7">
        <p className="text-[0.62rem] font-bold tracking-[0.14em] text-[var(--tes-cyan)]">
          {role.toUpperCase()}
        </p>
        <h3 className="mt-5 font-['Space_Grotesk'] text-3xl font-semibold tracking-[-0.05em] text-[var(--tes-deep)]">
          {name}
        </h3>
      </div>
    </article>
  );
}
