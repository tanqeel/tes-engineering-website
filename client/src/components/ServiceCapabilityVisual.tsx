import React from "react";

type ServiceVisual = {
  imageUrl: string;
  title: string;
  description: string;
  alt: string;
};

const visuals: Record<string, ServiceVisual> = {
  "structural-steel-detailing": {
    imageUrl:
      "/manus-storage/tes-service-model-coordination-explainer_47647bdd.png",
    title: "Structural context",
    description:
      "A visual explanation of how drawing context can transition into a coordinated structural frame.",
    alt: "Illustrative structural steel frame transitioning from 2D drafting context to a coordinated model.",
  },
  "3d-modeling": {
    imageUrl:
      "/manus-storage/tes-service-model-coordination-explainer_47647bdd.png",
    title: "Model coordination context",
    description:
      "A visual explanation of coordinated structural members and model-led spatial review.",
    alt: "Illustrative coordinated structural steel model with drafting context.",
  },
  "shop-drawing-production": {
    imageUrl:
      "/manus-storage/tes-service-fabrication-output-explainer_2c6edb31.png",
    title: "Fabrication output context",
    description:
      "A visual explanation of how connection and drawing context can support fabrication-oriented communication.",
    alt: "Illustrative steel connection with simplified fabrication drawing context.",
  },
  "quantity-takeoff-estimation": {
    imageUrl:
      "/manus-storage/tes-service-quantity-context-explainer_88523225.png",
    title: "Quantity context",
    description:
      "A visual explanation of how structural members can be organized for quantity and material context.",
    alt: "Illustrative structural steel frame with abstract material-quantity organization context.",
  },
  "ifc-bim-coordination": {
    imageUrl:
      "/manus-storage/tes-service-model-coordination-explainer_47647bdd.png",
    title: "Coordination context",
    description:
      "A visual explanation of model-led review without exposing private source-model files.",
    alt: "Illustrative coordinated structural steel model with drafting context.",
  },
  "fabrication-ready-output": {
    imageUrl:
      "/manus-storage/tes-service-fabrication-output-explainer_2c6edb31.png",
    title: "Detail-to-output context",
    description:
      "A visual explanation of connection detail and fabrication-oriented output context.",
    alt: "Illustrative steel connection with simplified fabrication drawing context.",
  },
};

export default function ServiceCapabilityVisual({
  serviceSlug,
}: {
  serviceSlug: string;
}) {
  const visual = visuals[serviceSlug];
  if (!visual) return null;

  return (
    <aside
      className="overflow-hidden border border-[var(--tes-line)] bg-[oklch(0.205_0.024_246)] text-[var(--tes-paper)]"
      aria-label="Illustrative service capability visual"
    >
      <div className="relative aspect-[16/8] min-h-64 overflow-hidden">
        <img
          className="size-full object-cover"
          src={visual.imageUrl}
          alt={visual.alt}
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[oklch(0.16_0.025_246_/_0.96)] via-[oklch(0.16_0.025_246_/_0.55)] to-transparent p-5 sm:p-6">
          <p className="text-[0.61rem] font-bold tracking-[0.14em] text-[var(--tes-orange)]">
            ILLUSTRATIVE CAPABILITY VIEW
          </p>
          <h2 className="mt-2 font-['Space_Grotesk'] text-2xl font-semibold tracking-[-0.05em] text-[var(--tes-paper)]">
            {visual.title}
          </h2>
        </div>
      </div>
      <div className="border-t border-[var(--tes-line)] p-5 sm:p-6">
        <p className="max-w-2xl text-sm leading-6 text-[var(--tes-ice)]">
          {visual.description} This is not a project-specific technical record,
          construction programme, or verified client result. Relevant public
          project evidence is presented separately below.
        </p>
      </div>
    </aside>
  );
}
