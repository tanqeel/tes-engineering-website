import React from "react";

const imageUrl =
  "/manus-storage/ai-assisted-structural-assembly-explainer_50e280ec.png";

export default function AIAssemblyExplainer() {
  return (
    <figure className="mt-10 overflow-hidden border border-[oklch(0.25_0.025_246_/_0.16)] bg-[oklch(0.205_0.024_246)] text-[var(--tes-paper)]">
      <div className="relative aspect-[16/7] min-h-72 overflow-hidden">
        <img
          className="size-full object-cover"
          src={imageUrl}
          alt="AI-assisted illustrative structural steel frame progressing from drafting linework to coordinated model members and a connection detail."
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[oklch(0.16_0.025_246_/_0.96)] via-[oklch(0.16_0.025_246_/_0.62)] to-transparent p-6 sm:p-8">
          <p className="text-[0.61rem] font-bold tracking-[0.14em] text-[var(--tes-orange)]">
            AI-ASSISTED ILLUSTRATIVE VISUAL
          </p>
          <figcaption className="mt-3 max-w-2xl text-sm leading-6 text-[var(--tes-ice)]">
            A generic explanatory view of drafting, coordinated model, and
            connection-detail context. It is not a TES project, construction
            schedule, erection order, or verified client result.
          </figcaption>
        </div>
      </div>
    </figure>
  );
}

export { imageUrl as aiAssemblyExplainerImageUrl };
