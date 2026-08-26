import { ArrowUpRight, Boxes } from "lucide-react";
import React from "react";
import { getProjectCapabilityVisual } from "@/content/capabilityVisuals";
import {
  publicProjectDisplayTitle,
  type PublicLibraryProject,
} from "@/lib/publicProjectLibrary";

function stableVisualIndex(value: string, length: number) {
  let hash = 0;
  for (let index = 0; index < value.length; index += 1) {
    hash = (hash * 31 + value.charCodeAt(index)) >>> 0;
  }
  return hash % length;
}

function getProjectVisual(project: PublicLibraryProject) {
  const approvedViews = project.outputs.filter(output => output.imageUrl);

  if (approvedViews.length > 0) {
    const output =
      approvedViews[stableVisualIndex(project.slug, approvedViews.length)]!;
    return {
      src: output.imageUrl!,
      alt: output.altText,
      label: "Approved output",
      isFallback: false,
    };
  }

  if (project.imageUrl) {
    return {
      src: project.imageUrl,
      alt: `${project.title}: selected public project view`,
      label: "Public-safe view",
      isFallback: false,
    };
  }

  const capabilityVisual = getProjectCapabilityVisual(project.serviceSlugs);
  return {
    src: capabilityVisual.imageUrl,
    alt: capabilityVisual.alt,
    label: "Service context only",
    isFallback: true,
  };
}

export default function ProjectCard({
  project,
  priority = false,
}: {
  project: PublicLibraryProject;
  priority?: boolean;
}) {
  const modelAvailable = Boolean(project.modelUrl);
  const visual = getProjectVisual(project);
  const outputCount = project.outputs.length;
  const displayTitle = publicProjectDisplayTitle(project);
  return (
    <article className="tes-project-card tes-mobile-motion-card group overflow-hidden">
      <a
        href={`/projects/${project.slug}`}
        className="block focus-visible:outline-none"
      >
        <div className="relative aspect-[1.3] overflow-hidden bg-[var(--tes-deep)]">
          {visual.isFallback ? (
            <div className="tes-grid-surface flex size-full flex-col justify-between p-5 text-[var(--tes-on-inverse)]">
              <span className="tes-route-code w-fit border-[var(--tes-line-on-inverse)] bg-[var(--tes-inverse-surface)] text-[var(--tes-muted-on-inverse)]">
                PUBLIC-SAFE STATE
              </span>
              <div>
                <p className="text-[0.61rem] font-bold tracking-[0.13em] text-[var(--tes-orange-soft)]">
                  SERVICE-LINKED DOSSIER
                </p>
                <p className="mt-3 font-['Space_Grotesk'] text-xl font-semibold leading-[0.96] tracking-[-0.045em]">
                  {project.services[0] ?? "Technical project context"}
                </p>
                <p className="mt-3 max-w-xs text-xs leading-5 text-[var(--tes-muted-on-inverse)]">
                  A project record is available; a public-safe preview has not been released for this dossier.
                </p>
              </div>
            </div>
          ) : (
            <img
              className="size-full object-cover object-center transition-transform duration-500 motion-safe:group-hover:scale-[1.035]"
              src={visual.src}
              alt={visual.alt}
              loading={priority ? "eager" : "lazy"}
              fetchPriority={priority ? "high" : "auto"}
            />
          )}
          <div
            className="absolute inset-0 bg-gradient-to-t from-[oklch(0.1_0.018_247_/_0.58)] via-transparent to-[oklch(0.1_0.018_247_/_0.16)]"
            aria-hidden="true"
          />
          <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-3 p-4">
            <span className="tes-project-chip">
              {project.tier === "flagship" ? "FEATURED DOSSIER" : visual.label}
            </span>
            {modelAvailable && (
              <span
                className="grid size-9 place-items-center rounded-full border border-[var(--tes-line-on-inverse)] bg-[var(--tes-inverse-surface)] text-[var(--tes-on-inverse)]"
                title="Interactive model available"
              >
                <Boxes className="size-4" aria-hidden="true" />
              </span>
            )}
          </div>
        </div>
        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 text-[0.62rem] font-bold tracking-[0.13em] text-[var(--tes-cyan)]">
            <span>PROJECT TYPE / {project.projectType.toUpperCase()}</span>
            <span>{outputCount} PUBLIC OUTPUT{outputCount === 1 ? "" : "S"}</span>
          </div>
          <h3 className="mt-6 font-['Space_Grotesk'] text-2xl font-semibold tracking-[-0.05em] text-[var(--tes-on-surface)]">
            {displayTitle}
          </h3>
          <p className="mt-3 line-clamp-2 text-sm leading-6 text-[var(--tes-muted)]">
            {project.services.slice(0, 3).join(" · ")}
          </p>
          <span className="mt-7 inline-flex items-center gap-2 text-[0.66rem] font-bold tracking-[0.11em] text-[var(--tes-orange)] transition-colors motion-safe:group-hover:text-[var(--tes-orange-soft)]">
            Open dossier{" "}
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </span>
        </div>
      </a>
    </article>
  );
}
