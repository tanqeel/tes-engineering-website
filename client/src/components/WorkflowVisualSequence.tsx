import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import React, { useEffect, useState } from "react";
import { capabilityVisuals } from "@/content/capabilityVisuals";

const workflowSlides = [
  {
    id: "scope",
    stage: "01",
    title: "Structural context",
    description: "Define the steel scope and coordinated system context.",
    visual: capabilityVisuals["structural-steel-detailing"],
  },
  {
    id: "model",
    stage: "02",
    title: "Model coordination",
    description: "Review members, connections, and spatial relationships.",
    visual: capabilityVisuals["3d-modeling"],
  },
  {
    id: "detail",
    stage: "03",
    title: "Detail package",
    description: "Bring technical decisions into clear drawing context.",
    visual: capabilityVisuals["shop-drawing-production"],
  },
  {
    id: "fabrication",
    stage: "04",
    title: "Fabrication data",
    description: "Organize precision information for downstream output.",
    visual: capabilityVisuals["fabrication-ready-output"],
  },
] as const;

export default function WorkflowVisualSequence() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const activeSlide = workflowSlides[activeIndex];

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const applyMotionPreference = () => {
      if (reducedMotion.matches) setIsPlaying(false);
    };

    applyMotionPreference();
    reducedMotion.addEventListener("change", applyMotionPreference);
    return () =>
      reducedMotion.removeEventListener("change", applyMotionPreference);
  }, []);

  useEffect(() => {
    if (!isPlaying) return;

    const timer = window.setInterval(() => {
      setActiveIndex(index => (index + 1) % workflowSlides.length);
    }, 4200);

    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const selectSlide = (index: number) => {
    setActiveIndex(index);
    setIsPlaying(false);
  };

  const moveSlide = (direction: -1 | 1) => {
    setActiveIndex(
      index =>
        (index + direction + workflowSlides.length) % workflowSlides.length
    );
    setIsPlaying(false);
  };

  return (
    <figure className="tes-inverse-surface overflow-hidden border border-[var(--tes-line-on-inverse)]">
      <div className="relative aspect-[4/3] min-h-[22rem] overflow-hidden sm:min-h-[27rem]">
        {workflowSlides.map((slide, index) => (
          <img
            alt={slide.visual.alt}
            className={
              index === activeIndex
                ? "absolute inset-0 size-full scale-100 object-cover opacity-100 transition-[opacity,transform] duration-700 ease-out"
                : "absolute inset-0 size-full scale-105 object-cover opacity-0 transition-[opacity,transform] duration-700 ease-out"
            }
            key={slide.id}
            loading={index === 0 ? "eager" : "lazy"}
            src={slide.visual.imageUrl}
          />
        ))}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[oklch(0.09_0.02_246_/_0.96)] via-[oklch(0.09_0.02_246_/_0.25)] to-transparent"
          aria-hidden="true"
        />

        <div className="absolute inset-x-0 bottom-0 flex flex-col gap-6 p-5 sm:p-7">
          <div aria-live="polite">
            <p className="text-[0.62rem] font-bold tracking-[0.14em] text-[var(--tes-orange)]">
              WORKFLOW SEQUENCE · {activeSlide.stage}
            </p>
            <h3 className="mt-2 font-['Space_Grotesk'] text-3xl font-semibold tracking-[-0.05em] text-[var(--tes-on-inverse)] sm:text-4xl">
              {activeSlide.title}
            </h3>
            <p className="mt-2 max-w-md text-sm leading-6 text-[var(--tes-muted-on-inverse)]">
              {activeSlide.description}
            </p>
          </div>

          <div className="flex items-center justify-between gap-4">
            <div
              className="flex items-center gap-2"
              aria-label="Workflow visual slides"
            >
              {workflowSlides.map((slide, index) => (
                <button
                  aria-label={`Show ${slide.title}`}
                  aria-pressed={index === activeIndex}
                  className={
                    index === activeIndex
                      ? "h-1.5 w-8 bg-[var(--tes-orange)] transition-[width,background-color] duration-200"
                      : "size-1.5 bg-[var(--tes-surface-soft)]/50 transition-colors duration-200 hover:bg-[var(--tes-surface-soft)]"
                  }
                  key={slide.id}
                  onClick={() => selectSlide(index)}
                  type="button"
                />
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                aria-label="Show previous workflow visual"
                className="grid size-10 place-items-center border border-[var(--tes-line-on-inverse)] bg-[var(--tes-inverse-surface)] text-[var(--tes-on-inverse)] transition-colors hover:border-[var(--tes-accent-on-inverse)]"
                onClick={() => moveSlide(-1)}
                type="button"
              >
                <ChevronLeft className="size-4" aria-hidden="true" />
              </button>
              <button
                aria-label={
                  isPlaying
                    ? "Pause workflow visual sequence"
                    : "Play workflow visual sequence"
                }
                className="grid size-10 place-items-center border border-[var(--tes-line-on-inverse)] bg-[var(--tes-inverse-surface)] text-[var(--tes-on-inverse)] transition-colors hover:border-[var(--tes-accent-on-inverse)]"
                onClick={() => setIsPlaying(playing => !playing)}
                type="button"
              >
                {isPlaying ? (
                  <Pause className="size-4" aria-hidden="true" />
                ) : (
                  <Play className="size-4" aria-hidden="true" />
                )}
              </button>
              <button
                aria-label="Show next workflow visual"
                className="grid size-10 place-items-center border border-[var(--tes-line-on-inverse)] bg-[var(--tes-inverse-surface)] text-[var(--tes-on-inverse)] transition-colors hover:border-[var(--tes-accent-on-inverse)]"
                onClick={() => moveSlide(1)}
                type="button"
              >
                <ChevronRight className="size-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="border-t border-[var(--tes-line-on-inverse)] px-5 py-4 text-sm leading-6 text-[var(--tes-muted-on-inverse)] sm:px-7">
        An illustrative visual sequence for the relationship between coordinated
        steel scope, model context, technical detailing, and fabrication-ready
        outputs.
      </figcaption>
    </figure>
  );
}
