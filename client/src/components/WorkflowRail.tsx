import React, { useState } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { getCapabilityVisual } from "@/content/capabilityVisuals";

const stages = [
  {
    number: "01",
    title: "Brief",
    description:
      "Align scope, project inputs, service requirements, and delivery priorities before work begins.",
    visualSlug: "structural-steel-detailing",
  },
  {
    number: "02",
    title: "Model",
    description:
      "Develop a coordinated structural-steel model that makes the scope visible and reviewable.",
    visualSlug: "3d-modeling",
  },
  {
    number: "03",
    title: "Detail",
    description:
      "Resolve member, connection, and fabrication context through a disciplined detailing process.",
    visualSlug: "shop-drawing-production",
  },
  {
    number: "04",
    title: "Drawings",
    description:
      "Prepare clear shop, assembly, layout, and supporting drawing outputs for the agreed scope.",
    visualSlug: "shop-drawing-production",
  },
  {
    number: "05",
    title: "Quantities",
    description:
      "Organize material, quantity, and takeoff information where it forms part of the commission.",
    visualSlug: "quantity-takeoff-estimation",
  },
  {
    number: "06",
    title: "Estimate",
    description:
      "Support cost-estimation workflows with structured trade takeoff information when requested.",
    visualSlug: "ifc-bim-coordination",
  },
  {
    number: "07",
    title: "Deliver",
    description:
      "Issue the agreed technical deliverables through a clear, accountable project communication path.",
    visualSlug: "fabrication-ready-output",
  },
] as const;

export default function WorkflowRail() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);
  const activeIndex = previewIndex ?? selectedIndex;
  const activeStage = stages[activeIndex];
  const activeVisual = getCapabilityVisual(activeStage.visualSlug);
  return (
    <div className="grid overflow-hidden border border-[var(--tes-line)] bg-[var(--tes-surface-raised)] lg:grid-cols-[minmax(16rem,0.52fr)_minmax(0,1fr)]">
      <div className="tes-inverse-copy relative isolate overflow-hidden border-b border-[var(--tes-line)] bg-[var(--tes-inverse-surface)] p-6 sm:p-8 lg:border-b-0 lg:border-r">
        {activeVisual && (
          <>
            <img
              className="absolute inset-0 -z-10 size-full object-cover opacity-45 transition-opacity duration-300 ease-out motion-reduce:transition-none"
              src={activeVisual.imageUrl}
              alt=""
              aria-hidden="true"
              loading="lazy"
            />
            <div
              className="absolute inset-0 -z-10 bg-[linear-gradient(135deg,oklch(0.12_0.02_246_/_0.98),oklch(0.12_0.02_246_/_0.67))]"
              aria-hidden="true"
            />
          </>
        )}
        <p className="text-[0.62rem] font-bold tracking-[0.14em] text-[var(--tes-orange)]">
          ACTIVE STAGE / {activeStage.number}
        </p>
        <h3 className="tes-display mt-7 text-4xl font-semibold text-[var(--tes-on-inverse)]">
          {activeStage.title}
        </h3>
        <p className="mt-4 max-w-sm text-sm leading-6 text-[var(--tes-muted-on-inverse)]">
          {activeStage.description}
        </p>
        <div className="mt-9 flex items-center gap-3 text-[0.66rem] font-bold tracking-[0.1em] text-[var(--tes-accent-on-inverse)]">
          <CheckCircle2 className="size-4" aria-hidden="true" /> CONNECTED
          DELIVERY FLOW
        </div>
      </div>
      <div
        className="grid sm:grid-cols-2 xl:grid-cols-4"
        onMouseLeave={() => setPreviewIndex(null)}
      >
        {stages.map((stage, index) => (
          <button
            className={`group min-h-40 border-b border-r border-[var(--tes-line)] p-5 text-left transition-colors sm:nth-[n+7]:border-b-0 xl:nth-[n+5]:border-b-0 ${activeIndex === index ? "tes-inverse-surface" : "bg-[var(--tes-surface-raised)] hover:bg-[var(--tes-inverse-surface)]"}`}
            type="button"
            onClick={() => setSelectedIndex(index)}
            onMouseEnter={() => setPreviewIndex(index)}
            onFocus={() => setPreviewIndex(index)}
            onBlur={() => setPreviewIndex(null)}
            aria-pressed={selectedIndex === index}
            key={stage.title}
          >
            <span className={`text-[0.61rem] font-bold tracking-[0.12em] ${activeIndex === index ? "text-[var(--tes-orange-soft)]" : "text-[var(--tes-orange)] group-hover:text-[var(--tes-orange-soft)]"}`}>
              {stage.number}
            </span>
            <span className={`mt-7 block font-['Space_Grotesk'] text-xl font-semibold tracking-[-0.04em] ${activeIndex === index ? "text-[var(--tes-on-inverse)]" : "text-[var(--tes-on-surface)] group-hover:text-[var(--tes-on-inverse)]"}`}>
              {stage.title}
            </span>
            <span className="sr-only">{stage.description}</span>
            <ArrowUpRight
              className={`mt-5 size-4 transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 ${activeIndex === index ? "text-[var(--tes-accent-on-inverse)]" : "text-[var(--tes-muted)] group-hover:text-[var(--tes-accent-on-inverse)]"}`}
              aria-hidden="true"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
