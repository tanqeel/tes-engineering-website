import { ChevronRight } from "lucide-react";
import React, { useEffect, useState } from "react";
import type { PublicProjectOutput } from "@/lib/publicProjectLibrary";

export type ImageProjectOutput = PublicProjectOutput & { imageUrl: string };

export default function ProjectOutputGallery({
  projectTitle,
  outputs,
}: {
  projectTitle: string;
  outputs: ImageProjectOutput[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeOutput = outputs[activeIndex] || outputs[0];

  useEffect(() => {
    if (activeIndex >= outputs.length) setActiveIndex(0);
  }, [activeIndex, outputs.length]);

  if (!activeOutput) {
    return (
      <section className="container grid gap-8 py-14 lg:grid-cols-[1.2fr_0.8fr] lg:py-20">
        <div className="tes-grid-surface aspect-[1.45] border border-[var(--tes-line)] bg-[var(--tes-surface-soft)]" />
        <div className="flex flex-col justify-center">
          <p className="tes-eyebrow">Selected outputs</p>
          <h2 className="tes-display mt-4 text-4xl font-semibold leading-[0.92] text-[var(--tes-on-surface)]">
            Public project output is being prepared.
          </h2>
          <p className="mt-5 text-sm leading-6 text-[var(--tes-muted)]">
            This project remains in the field, but no approved public image
            derivative is available to display yet. Source files are not exposed
            as a substitute.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="container grid gap-8 py-14 lg:grid-cols-[1.2fr_0.8fr] lg:py-20">
      <div className="overflow-hidden border border-[var(--tes-line)] bg-[var(--tes-surface-soft)] p-2 sm:p-3">
        <div className="relative aspect-[1.45] bg-[var(--tes-surface-soft)]">
          <img
            className="size-full object-contain mix-blend-multiply"
            src={activeOutput.imageUrl}
            alt={
              activeOutput.altText || `${projectTitle} selected project output`
            }
          />
        </div>
      </div>
      <div className="flex flex-col justify-center">
        <p className="tes-eyebrow">Selected outputs</p>
        <h2 className="tes-display mt-4 text-4xl font-semibold leading-[0.92] text-[var(--tes-on-surface)]">
          {outputs.length > 1
            ? "Move between project views."
            : "Inspect this project output."}
        </h2>
        <p className="mt-5 text-sm leading-6 text-[var(--tes-muted)]">
          Each visible item is a selected project output linked to its service
          context. It is not a download or a replacement for contractual
          engineering documentation.
        </p>
        <div className="mt-7 divide-y divide-[var(--tes-line)] border-y border-[var(--tes-line)]">
          {outputs.map((output, index) => (
            <button
              className={`flex w-full items-center justify-between gap-4 py-4 text-left transition-colors ${index === activeIndex ? "text-[var(--tes-orange)]" : "text-[var(--tes-on-surface)] hover:text-[var(--tes-cyan)]"}`}
              type="button"
              onClick={() => setActiveIndex(index)}
              key={output.id}
              aria-pressed={index === activeIndex}
            >
              <span>
                <span className="mr-3 text-[0.62rem] font-bold tracking-[0.12em] text-[var(--tes-muted)]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-['Space_Grotesk'] text-lg font-semibold tracking-[-0.04em]">
                  {output.title}
                </span>
              </span>
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
