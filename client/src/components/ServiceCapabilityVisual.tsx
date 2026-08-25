import React from "react";
import { getCapabilityVisual } from "@/content/capabilityVisuals";

export default function ServiceCapabilityVisual({
  serviceSlug,
}: {
  serviceSlug: string;
}) {
  const visual = getCapabilityVisual(serviceSlug);
  if (!visual) return null;

  return (
    <aside
      className="overflow-hidden border border-[var(--tes-line)] bg-[var(--tes-surface-raised)] text-[var(--tes-on-surface)]"
      aria-label="Service capability overview"
    >
      <div className="relative aspect-[16/8] min-h-64 overflow-hidden">
        <img
          className="size-full object-cover"
          src={visual.imageUrl}
          alt={visual.alt}
        />
        <div           className="tes-inverse-copy absolute inset-x-0 bottom-0 bg-gradient-to-t from-[oklch(0.16_0.025_246_/_0.78)] via-[oklch(0.16_0.025_246_/_0.34)] to-transparent p-5 sm:p-6">
          <p className="text-[0.61rem] font-bold tracking-[0.14em] text-[var(--tes-orange)]">
            SERVICE CAPABILITY
          </p>
          <h2 className="mt-2 font-['Space_Grotesk'] text-2xl font-semibold tracking-[-0.05em] text-[var(--tes-on-inverse)]">
            {visual.title}
          </h2>
        </div>
      </div>
      <div className="border-t border-[var(--tes-line)] p-5 sm:p-6">
        <p className="max-w-2xl text-sm leading-6 text-[var(--tes-muted)]">
          {visual.description} Relevant public project work is presented below.
        </p>
      </div>
    </aside>
  );
}
