import { ChevronLeft, ChevronRight, Layers3 } from "lucide-react";
import { useState } from "react";
import React from "react";

export type SequenceStep = {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  altText: string;
};

export default function ProjectSequence({
  projectTitle,
  steps,
  sequenceMode = "static-output-sequence",
}: {
  projectTitle: string;
  steps: SequenceStep[];
  sequenceMode?: "static-output-sequence" | "verified-staged-4d";
}) {
  const [active, setActive] = useState(0);
  if (steps.length === 0) return null;
  const step = steps[active];
  return (
    <section className="border-y border-[var(--tes-line)] bg-[var(--tes-surface-raised)] py-14 lg:py-20">
      <div className="container grid gap-8 lg:grid-cols-[0.72fr_1.28fr]">
        <div>
          <p className="tes-eyebrow">
            {sequenceMode === "verified-staged-4d"
              ? "Verified staged project sequence"
              : "Static project sequence"}
          </p>
          <h2 className="tes-display mt-4 text-4xl font-semibold leading-[0.93] text-[var(--tes-on-surface)]">
            Move through the selected engineering views.
          </h2>
          <p className="mt-5 max-w-md text-sm leading-6 text-[var(--tes-muted)]">
            {sequenceMode === "verified-staged-4d"
              ? "This approved staged sequence presents the supplied public model progression."
              : "This public sequence uses approved static project outputs as an extensible foundation. It does not claim a construction schedule, assembly order, or actual timing where no approved sequence data exists."}
          </p>
          <div className="mt-8 flex items-center gap-3 text-[0.62rem] font-bold tracking-[0.12em] text-[var(--tes-cyan)]">
            <Layers3 className="size-4" aria-hidden="true" />{" "}
            {projectTitle.toUpperCase()}
          </div>
        </div>
        <div className="tes-tech-card overflow-hidden">
          <div className="bg-[var(--tes-surface-soft)] p-2 sm:p-3">
            <div className="relative aspect-[1.42] overflow-hidden">
              <img
                className="size-full object-contain mix-blend-multiply"
                src={step.imageUrl}
                alt={step.altText}
              />
            </div>
          </div>
          <div className="grid gap-5 p-5 sm:grid-cols-[1fr_auto] sm:items-end">
            <div>
              <p className="text-[0.61rem] font-bold tracking-[0.14em] text-[var(--tes-orange)]">
                STEP {String(active + 1).padStart(2, "0")} /{" "}
                {String(steps.length).padStart(2, "0")}
              </p>
              <h3 className="mt-3 font-['Space_Grotesk'] text-2xl font-semibold tracking-[-0.05em] text-[var(--tes-on-surface)]">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-[var(--tes-muted)]">
                {step.description}
              </p>
            </div>
            <div className="flex gap-2">
              <button
                className="grid size-10 place-items-center border border-[var(--tes-line)] text-[var(--tes-on-surface)] disabled:opacity-40"
                type="button"
                onClick={() => setActive(index => Math.max(0, index - 1))}
                disabled={active === 0}
                aria-label="Previous sequence step"
              >
                <ChevronLeft className="size-4" aria-hidden="true" />
              </button>
              <button
                className="grid size-10 place-items-center border border-[var(--tes-line)] text-[var(--tes-on-surface)] disabled:opacity-40"
                type="button"
                onClick={() =>
                  setActive(index => Math.min(steps.length - 1, index + 1))
                }
                disabled={active === steps.length - 1}
                aria-label="Next sequence step"
              >
                <ChevronRight className="size-4" aria-hidden="true" />
              </button>
            </div>
          </div>
          <div className="grid grid-cols-2 border-t border-[var(--tes-line)] sm:grid-cols-4">
            {steps.map((item, index) => (
              <button
                type="button"
                key={item.id}
                className={`border-r border-[var(--tes-line)] px-3 py-4 text-left text-[0.59rem] font-bold tracking-[0.1em] ${index === active ? "tes-inverse-surface" : "text-[var(--tes-muted)] hover:bg-[var(--tes-inverse-surface)] hover:text-[var(--tes-on-inverse)]"}`}
                onClick={() => setActive(index)}
                aria-pressed={index === active}
              >
                <span className={index === active ? "text-[var(--tes-orange-soft)]" : "text-[var(--tes-orange)]"}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="mt-2 block">{item.title}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
