import React from "react";
import { ArrowUpRight, FileCheck2, Layers3, MoveUpRight } from "lucide-react";

export type EvidenceVisual = {
  storageUrl: string | null;
  altText: string | null;
  caption: string | null;
  width: number | null;
  height: number | null;
};

export type FeaturedEvidenceProject = {
  slug: string;
  title: string;
  market: string;
  projectType: string | null;
  evidenceSummary: string;
  webReadinessScore: number | null;
  featuredRank: number | null;
  hero: EvidenceVisual | null;
};

export function EvidenceMetadata({
  market,
  compact = false,
}: {
  market?: string | null;
  compact?: boolean;
}) {
  return (
    <div
      className={`grid items-center gap-3 text-[0.58rem] font-bold tracking-[0.12em] text-[var(--tes-ice)] ${compact ? "grid-cols-[auto_1fr]" : "grid-cols-[auto_1fr_auto]"}`}
    >
      <span
        className="size-1.5 rounded-full bg-[var(--tes-orange)]"
        aria-hidden="true"
      />
      <span className="truncate">
        PUBLIC DERIVATIVE · SOURCE RETAINED PRIVATELY
      </span>
      {!compact && <span>{market?.toUpperCase() || ""}</span>}
    </div>
  );
}

export function EvidenceHero({
  project,
  loading = false,
}: {
  project?: FeaturedEvidenceProject;
  loading?: boolean;
}) {
  const image = project?.hero?.storageUrl;
  return (
    <div className="relative mx-auto w-full max-w-2xl self-center lg:mx-0 lg:self-end">
      <div
        className="absolute -inset-6 bg-[radial-gradient(circle_at_70%_42%,oklch(0.7_0.1_205_/_0.2),transparent_58%)] blur-2xl"
        aria-hidden="true"
      />
      <div className="tes-tech-card relative overflow-hidden p-2 sm:p-3">
        <div className="relative aspect-[1.2] overflow-hidden bg-[var(--tes-paper)]">
          {image ? (
            <img
              className="size-full object-cover object-center mix-blend-multiply"
              src={image}
              alt={
                project?.hero?.altText || "Reviewed structural drawing evidence"
              }
            />
          ) : (
            <div className="tes-grid-surface grid size-full place-items-center bg-[var(--tes-paper)] px-8 text-center text-sm font-semibold text-[var(--tes-deep)]">
              {loading
                ? "Loading project evidence…"
                : "No public drawing derivative is connected yet."}
            </div>
          )}
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-5 bg-gradient-to-t from-[oklch(0.125_0.018_247_/_0.94)] via-[oklch(0.125_0.018_247_/_0.54)] to-transparent p-5 pt-16">
            <div>
              <p className="text-[0.62rem] font-bold tracking-[0.14em] text-[var(--tes-orange)]">
                {project ? "REVIEWED PROJECT EVIDENCE" : "CATALOGUE CONNECTING"}
              </p>
              <p className="mt-1 font-['Space_Grotesk'] text-lg font-semibold tracking-[-0.04em] text-[var(--tes-paper)]">
                {project?.title || "Structural drawing derivative"}
              </p>
            </div>
            <span className="rounded-full border border-[var(--tes-line)] bg-[oklch(0.125_0.018_247_/_0.55)] p-2 text-[var(--tes-paper)]">
              <MoveUpRight className="size-4" aria-hidden="true" />
            </span>
          </div>
        </div>
        <div className="px-2 py-3">
          <EvidenceMetadata market={project?.market} />
        </div>
      </div>
    </div>
  );
}

export function EvidenceCard({
  project,
  loading = false,
  projectHref = "#quote",
}: {
  project?: FeaturedEvidenceProject;
  loading?: boolean;
  projectHref?: string;
}) {
  const image = project?.hero?.storageUrl;
  return (
    <article className="tes-tech-card group overflow-hidden">
      <div className="relative aspect-[1.32] overflow-hidden bg-[var(--tes-paper)]">
        {image ? (
          <img
            className="size-full object-cover mix-blend-multiply transition-transform duration-500 motion-safe:group-hover:scale-[1.035]"
            src={image}
            alt={
              project?.hero?.altText || "Reviewed structural drawing evidence"
            }
          />
        ) : (
          <div className="tes-grid-surface grid size-full place-items-center bg-[var(--tes-paper)] px-6 text-center text-sm font-semibold text-[var(--tes-deep)]">
            {loading
              ? "Loading reviewed evidence…"
              : "No public derivative connected"}
          </div>
        )}
        <span className="absolute left-4 top-4 inline-flex items-center gap-2 border border-[var(--tes-line)] bg-[oklch(0.125_0.018_247_/_0.8)] px-2.5 py-1 text-[0.58rem] font-bold tracking-[0.12em] text-[var(--tes-paper)]">
          <FileCheck2
            className="size-3 text-[var(--tes-orange)]"
            aria-hidden="true"
          />{" "}
          REVIEWED
        </span>
      </div>
      <div className="p-5">
        <EvidenceMetadata market={project?.market} compact />
        <h3 className="mt-6 font-['Space_Grotesk'] text-2xl font-semibold tracking-[-0.05em] text-[var(--tes-paper)]">
          {project?.title || "Project evidence pending"}
        </h3>
        <p className="mt-2 text-sm leading-6 text-[var(--tes-ice)]">
          {project?.projectType ||
            "Selected archive evidence is being prepared for controlled public use."}
        </p>
        <a
          className="mt-6 inline-flex items-center gap-2 text-[0.66rem] font-bold tracking-[0.12em] text-[var(--tes-orange)] transition-colors hover:text-[var(--tes-orange-soft)]"
          href={projectHref}
        >
          {projectHref === "#quote"
            ? "Discuss a similar scope"
            : "Explore evidence"}{" "}
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}

export function EvidenceProcessBlock({
  number,
  title,
  body,
}: {
  number: string;
  title: string;
  body: string;
}) {
  return (
    <article className="bg-[var(--tes-ink)] p-6">
      <Layers3 className="size-5 text-[var(--tes-cyan)]" aria-hidden="true" />
      <span className="mt-12 block text-[0.62rem] font-bold tracking-[0.14em] text-[var(--tes-orange)]">
        {number}
      </span>
      <h3 className="mt-2 font-['Space_Grotesk'] text-xl font-semibold tracking-[-0.04em] text-[var(--tes-paper)]">
        {title}
      </h3>
      <p className="mt-3 text-sm leading-6 text-[var(--tes-ice)]">{body}</p>
    </article>
  );
}
