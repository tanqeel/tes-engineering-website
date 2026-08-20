import React, { useState } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

const stages = [
  [
    "01",
    "Brief",
    "Align scope, project inputs, service requirements, and delivery priorities before work begins.",
  ],
  [
    "02",
    "Model",
    "Develop a coordinated structural-steel model that makes the scope visible and reviewable.",
  ],
  [
    "03",
    "Detail",
    "Resolve member, connection, and fabrication context through a disciplined detailing process.",
  ],
  [
    "04",
    "Drawings",
    "Prepare clear shop, assembly, layout, and supporting drawing outputs for the agreed scope.",
  ],
  [
    "05",
    "Quantities",
    "Organize material, quantity, and takeoff information where it forms part of the commission.",
  ],
  [
    "06",
    "Estimate",
    "Support cost-estimation workflows with structured trade takeoff information when requested.",
  ],
  [
    "07",
    "Deliver",
    "Issue the agreed technical deliverables through a clear, accountable project communication path.",
  ],
] as const;

export default function WorkflowRail() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [, title, description] = stages[activeIndex];
  return (
    <div className="grid overflow-hidden border border-[var(--tes-line)] bg-[var(--tes-panel)] lg:grid-cols-[minmax(16rem,0.52fr)_minmax(0,1fr)]">
      <div className="border-b border-[var(--tes-line)] bg-[oklch(0.18_0.022_246)] p-6 sm:p-8 lg:border-b-0 lg:border-r">
        <p className="text-[0.62rem] font-bold tracking-[0.14em] text-[var(--tes-orange)]">
          ACTIVE STAGE / {stages[activeIndex][0]}
        </p>
        <h3 className="tes-display mt-7 text-4xl font-semibold text-[var(--tes-paper)]">
          {title}
        </h3>
        <p className="mt-4 max-w-sm text-sm leading-6 text-[var(--tes-ice)]">
          {description}
        </p>
        <div className="mt-9 flex items-center gap-3 text-[0.66rem] font-bold tracking-[0.1em] text-[var(--tes-cyan)]">
          <CheckCircle2 className="size-4" aria-hidden="true" /> CONNECTED
          DELIVERY FLOW
        </div>
      </div>
      <div className="grid sm:grid-cols-2 xl:grid-cols-4">
        {stages.map(([number, stageTitle, stageDescription], index) => (
          <button
            className={`group min-h-40 border-b border-r border-[var(--tes-line)] p-5 text-left transition-colors focus-visible:outline-none sm:nth-[n+7]:border-b-0 xl:nth-[n+5]:border-b-0 ${activeIndex === index ? "bg-[oklch(0.26_0.045_228)]" : "bg-[var(--tes-panel)] hover:bg-[oklch(0.245_0.032_235)]"}`}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-pressed={activeIndex === index}
            key={stageTitle}
          >
            <span className="text-[0.61rem] font-bold tracking-[0.12em] text-[var(--tes-orange)]">
              {number}
            </span>
            <span className="mt-7 block font-['Space_Grotesk'] text-xl font-semibold tracking-[-0.04em] text-[var(--tes-paper)]">
              {stageTitle}
            </span>
            <span className="sr-only">{stageDescription}</span>
            <ArrowUpRight
              className={`mt-5 size-4 transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 ${activeIndex === index ? "text-[var(--tes-cyan)]" : "text-[var(--tes-ice)]"}`}
              aria-hidden="true"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
