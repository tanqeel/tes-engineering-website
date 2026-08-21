import { ChevronLeft, ChevronRight, Layers3 } from "lucide-react";
import React, { useState } from "react";

const stages = [
  {
    id: "2d-context",
    number: "01",
    title: "2D context",
    description:
      "A generic drafting baseline illustrates how spatial and technical context can be reviewed.",
    imageUrl: "/manus-storage/ai-assembly-stage-01-2d_19ac6b40.png",
    altText:
      "AI-assisted illustrative 2D linework for a generic steel-frame concept.",
  },
  {
    id: "coordination",
    number: "02",
    title: "Coordinate",
    description:
      "Selected members transition from drafting linework into an abstract model-coordination view.",
    imageUrl: "/manus-storage/ai-assembly-stage-02-coordination_a42b7ede.png",
    altText:
      "AI-assisted illustrative generic steel-frame linework transitioning into coordinated 3D members.",
  },
  {
    id: "model-context",
    number: "03",
    title: "Model context",
    description:
      "A fuller generic frame visualizes relationships that can be considered in a model-led review.",
    imageUrl: "/manus-storage/ai-assembly-stage-03-model_2786b27e.png",
    altText:
      "AI-assisted illustrative coordinated generic steel-frame model context with bracing.",
  },
  {
    id: "detail-context",
    number: "04",
    title: "Detail context",
    description:
      "A generic connection view explains how a detail-level output can relate to the wider frame.",
    imageUrl: "/manus-storage/ai-assembly-stage-04-detail_b8c67e14.png",
    altText:
      "AI-assisted illustrative generic beam-to-column connection and brace detail context.",
  },
] as const;

export default function AIAssemblyExplainer() {
  const [activeStage, setActiveStage] = useState(0);
  const stage = stages[activeStage];

  return (
    <section
      className="mt-10 overflow-hidden border border-[oklch(0.25_0.025_246_/_0.16)] bg-[oklch(0.205_0.024_246)] text-[var(--tes-paper)]"
      aria-label="AI-assisted illustrative engineering sequence"
    >
      <figure>
        <div className="relative aspect-[16/7] min-h-72 overflow-hidden">
          <img
            className="size-full object-cover"
            src={stage.imageUrl}
            alt={stage.altText}
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[oklch(0.16_0.025_246_/_0.96)] via-[oklch(0.16_0.025_246_/_0.62)] to-transparent p-6 sm:p-8">
            <p className="text-[0.61rem] font-bold tracking-[0.14em] text-[var(--tes-orange)]">
              AI-ASSISTED ILLUSTRATIVE VISUAL
            </p>
            <figcaption className="mt-3 max-w-2xl text-sm leading-6 text-[var(--tes-ice)]">
              A generic four-step explainer for drafting, coordinated model, and
              detail context. It is not a TES project, construction schedule,
              erection order, or verified client result.
            </figcaption>
          </div>
        </div>
      </figure>
      <div className="grid gap-5 border-t border-[var(--tes-line)] p-5 sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <div className="flex items-center gap-2 text-[0.62rem] font-bold tracking-[0.12em] text-[var(--tes-cyan)]">
            <Layers3 className="size-4" aria-hidden="true" /> ILLUSTRATIVE STAGE{" "}
            {stage.number} / {String(stages.length).padStart(2, "0")}
          </div>
          <h3 className="mt-3 font-['Space_Grotesk'] text-2xl font-semibold tracking-[-0.05em] text-[var(--tes-paper)]">
            {stage.title}
          </h3>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--tes-ice)]">
            {stage.description}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            className="grid size-10 place-items-center border border-[var(--tes-line)] text-[var(--tes-paper)] disabled:opacity-40"
            type="button"
            onClick={() => setActiveStage(index => Math.max(0, index - 1))}
            disabled={activeStage === 0}
            aria-label="Previous illustrative stage"
          >
            <ChevronLeft className="size-4" aria-hidden="true" />
          </button>
          <button
            className="grid size-10 place-items-center border border-[var(--tes-line)] text-[var(--tes-paper)] disabled:opacity-40"
            type="button"
            onClick={() =>
              setActiveStage(index => Math.min(stages.length - 1, index + 1))
            }
            disabled={activeStage === stages.length - 1}
            aria-label="Next illustrative stage"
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
            className={`border-r border-[var(--tes-line)] px-3 py-4 text-left text-[0.59rem] font-bold tracking-[0.1em] ${index === activeStage ? "bg-[oklch(0.26_0.045_228)] text-[var(--tes-paper)]" : "text-[var(--tes-ice)] hover:bg-[oklch(0.245_0.032_235)]"}`}
            onClick={() => setActiveStage(index)}
            aria-pressed={index === activeStage}
          >
            <span className="text-[var(--tes-orange)]">{item.number}</span>
            <span className="mt-2 block">{item.title}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
