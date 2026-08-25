import { ChevronLeft, ChevronRight, Layers3 } from "lucide-react";
import React, { useState } from "react";

export type StructuralSequenceSource = "illustrative" | "verified-staged-4d";

const stages = [
  {
    id: "2d-context",
    number: "01",
    title: "2D context",
    description:
      "A drafting baseline establishes the spatial and technical context for the sequence.",
    imageUrl:
      "/manus-storage/tes-structural-sequence-01-2d-context_ea91e051.png",
    altText: "Illustrative 2D linework for a structural steel frame concept.",
  },
  {
    id: "coordination",
    number: "02",
    title: "Coordinate",
    description:
      "Selected members transition from drafting linework into a model-coordination view.",
    imageUrl:
      "/manus-storage/tes-structural-sequence-02-model-coordination_068e9e14.png",
    altText:
      "Illustrative steel-frame linework transitioning into coordinated 3D members.",
  },
  {
    id: "model-context",
    number: "03",
    title: "Model context",
    description:
      "A fuller structural frame visualizes relationships considered in a model-led review.",
    imageUrl:
      "/manus-storage/tes-structural-sequence-03-structural-frame_6464869a.png",
    altText: "Illustrative coordinated structural steel frame with bracing.",
  },
  {
    id: "detail-context",
    number: "04",
    title: "Detail context",
    description:
      "A connection view explains how a detail-level output can relate to the wider frame.",
    imageUrl:
      "/manus-storage/tes-structural-sequence-04-detail-context_603a3006.png",
    altText: "Illustrative beam-to-column connection and brace detail context.",
  },
] as const;

export default function IllustrativeStructuralSequence() {
  const [activeStage, setActiveStage] = useState(0);
  const stage = stages[activeStage];

  return (
    <section
      className="mt-10 overflow-hidden border border-[oklch(0.25_0.025_246_/_0.16)] bg-[var(--tes-surface-raised)] text-[var(--tes-on-surface)]"
      aria-label="Structural delivery sequence"
    >
      <figure>
        <div className="relative aspect-[16/7] min-h-72 overflow-hidden">
          <img
            className="size-full object-cover"
            src={stage.imageUrl}
            alt={stage.altText}
          />
          <div className="tes-inverse-copy absolute inset-x-0 bottom-0 bg-gradient-to-t from-[oklch(0.16_0.025_246_/_0.96)] via-[oklch(0.16_0.025_246_/_0.62)] to-transparent p-6 sm:p-8">
            <p className="text-[0.61rem] font-bold tracking-[0.14em] text-[var(--tes-orange)]">
              STRUCTURAL DELIVERY SEQUENCE
            </p>
            <figcaption className="mt-3 max-w-2xl text-sm leading-6 text-[var(--tes-muted-on-inverse)]">
              A four-step view of drafting, coordinated model, and detail
              context across the TES delivery path.
            </figcaption>
          </div>
        </div>
      </figure>
      <div className="grid gap-5 border-t border-[var(--tes-line)] p-5 sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <div className="flex items-center gap-2 text-[0.62rem] font-bold tracking-[0.12em] text-[var(--tes-cyan)]">
            <Layers3 className="size-4" aria-hidden="true" /> PROCESS STAGE{" "}
            {stage.number} / {String(stages.length).padStart(2, "0")}
          </div>
          <h3 className="mt-3 font-['Space_Grotesk'] text-2xl font-semibold tracking-[-0.05em] text-[var(--tes-on-surface)]">
            {stage.title}
          </h3>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--tes-muted)]">
            {stage.description}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            className="grid size-10 place-items-center border border-[var(--tes-line)] text-[var(--tes-on-surface)] disabled:opacity-40"
            type="button"
            onClick={() => setActiveStage(index => Math.max(0, index - 1))}
            disabled={activeStage === 0}
            aria-label="Previous process stage"
          >
            <ChevronLeft className="size-4" aria-hidden="true" />
          </button>
          <button
            className="grid size-10 place-items-center border border-[var(--tes-line)] text-[var(--tes-on-surface)] disabled:opacity-40"
            type="button"
            onClick={() =>
              setActiveStage(index => Math.min(stages.length - 1, index + 1))
            }
            disabled={activeStage === stages.length - 1}
            aria-label="Next process stage"
          >
            <ChevronRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>
      <div className="grid grid-cols-2 border-t border-[var(--tes-line)] sm:grid-cols-4">
        {stages.map((item, index) => (
          <button
            type="button"
            key={item.id}
            className={`border-r border-[var(--tes-line)] px-3 py-4 text-left text-[0.59rem] font-bold tracking-[0.1em] ${index === activeStage ? "tes-inverse-surface" : "text-[var(--tes-muted)] hover:bg-[var(--tes-inverse-surface)] hover:text-[var(--tes-on-inverse)]"}`}
            onClick={() => setActiveStage(index)}
            aria-pressed={index === activeStage}
          >
            <span className={index === activeStage ? "text-[var(--tes-orange-soft)]" : "text-[var(--tes-orange)]"}>{item.number}</span>
            <span className="mt-2 block">{item.title}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
