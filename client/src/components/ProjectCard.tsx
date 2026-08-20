import { ArrowUpRight, Boxes } from "lucide-react";
import React from "react";
import type { PublicLibraryProject } from "@/lib/publicProjectLibrary";

export default function ProjectCard({
  project,
  priority = false,
}: {
  project: PublicLibraryProject;
  priority?: boolean;
}) {
  const modelAvailable = Boolean(project.modelUrl);
  return (
    <article className="tes-project-card group overflow-hidden">
      <a
        href={`/projects/${project.slug}`}
        className="block focus-visible:outline-none"
      >
        <div className="relative aspect-[1.3] overflow-hidden bg-[var(--tes-paper)] p-2">
          {project.imageUrl ? (
            <img
              className="size-full object-contain object-center mix-blend-multiply transition-transform duration-500 motion-safe:group-hover:scale-[1.025]"
              src={project.imageUrl}
              alt={`${project.title}: selected ${project.outputs[0]?.title || "project output"}`}
              loading={priority ? "eager" : "lazy"}
              fetchPriority={priority ? "high" : "auto"}
            />
          ) : (
            <div
              className="tes-grid-surface size-full bg-[var(--tes-paper)]"
              aria-hidden="true"
            />
          )}
          <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-3 p-4">
            <span className="tes-project-chip">
              {project.tier === "flagship"
                ? "Featured project"
                : "Project output"}
            </span>
            {modelAvailable && (
              <span
                className="grid size-9 place-items-center rounded-full border border-white/30 bg-[oklch(0.125_0.018_247_/_0.76)] text-[var(--tes-paper)]"
                title="Interactive model available"
              >
                <Boxes className="size-4" aria-hidden="true" />
              </span>
            )}
          </div>
        </div>
        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 text-[0.62rem] font-bold tracking-[0.13em] text-[var(--tes-cyan)]">
            <span>{project.market.toUpperCase()}</span>
            <span>{project.projectType.toUpperCase()}</span>
          </div>
          <h3 className="mt-6 font-['Space_Grotesk'] text-2xl font-semibold tracking-[-0.05em] text-[var(--tes-paper)]">
            {project.title}
          </h3>
          <p className="mt-3 line-clamp-2 text-sm leading-6 text-[var(--tes-ice)]">
            {project.services.slice(0, 3).join(" · ")}
          </p>
          <span className="mt-7 inline-flex items-center gap-2 text-[0.66rem] font-bold tracking-[0.11em] text-[var(--tes-orange)] transition-colors group-hover:text-[var(--tes-orange-soft)]">
            View project{" "}
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </span>
        </div>
      </a>
    </article>
  );
}
