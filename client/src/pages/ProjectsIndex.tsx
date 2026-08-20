import React from "react";
import { EvidenceCard, type FeaturedEvidenceProject } from "@/components/EvidencePrimitives";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { trpc } from "@/lib/trpc";
import { FileCheck2, Loader2 } from "lucide-react";

export type SelectedProjectIndexItem = {
  slug: string;
  title: string;
  projectType: string | null;
};

export function SelectedProjectCard({ project }: { project: SelectedProjectIndexItem }) {
  return (
    <article className="tes-tech-card overflow-hidden" data-project-state="selected">
      <div className="tes-grid-surface grid aspect-[1.32] place-items-center bg-[oklch(0.18_0.022_246)] p-6 text-center">
        <span className="border border-dashed border-[var(--tes-line)] px-3 py-2 text-[0.62rem] font-bold tracking-[0.14em] text-[var(--tes-ice)]">SELECTED FOR PUBLIC REVIEW</span>
      </div>
      <div className="p-5">
        <p className="text-[0.6rem] font-bold tracking-[0.12em] text-[var(--tes-orange)]">NO PUBLIC DERIVATIVE YET</p>
        <h2 className="mt-6 font-['Space_Grotesk'] text-2xl font-semibold tracking-[-0.05em] text-[var(--tes-paper)]">{project.title}</h2>
        <p className="mt-2 text-sm leading-6 text-[var(--tes-ice)]">{project.projectType || "Selected project record"}</p>
        <p className="mt-5 text-sm leading-6 text-[var(--tes-ice)]">This project is retained as a selected portfolio record. Its archive material and any potential derivatives remain private until separately reviewed and published.</p>
      </div>
    </article>
  );
}

export default function ProjectsIndex() {
  const projectsQuery = trpc.catalogue.projectIndex.useQuery();
  return (
    <div className="tes-site">
      <SiteHeader />
      <main>
        <section className="border-b border-[var(--tes-line)]">
          <div className="container py-14 lg:py-20">
            <p className="tes-eyebrow">Published evidence index</p>
            <h1 className="tes-display mt-5 max-w-4xl text-5xl font-semibold leading-[0.88] text-[var(--tes-paper)] sm:text-7xl">Technical evidence, selected with intent.</h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-[var(--tes-ice)]">Each published record connects a verified TES project scope with controlled public drawing derivatives. Original project files, model sources, and archive material remain private.</p>
          </div>
        </section>
        <section className="container py-12 lg:py-18">
          {projectsQuery.isLoading ? (
            <div className="flex min-h-72 items-center justify-center gap-3 text-sm text-[var(--tes-ice)]"><Loader2 className="size-5 animate-spin" aria-hidden="true" />Loading published project evidence…</div>
          ) : projectsQuery.data?.length ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {projectsQuery.data.map(project => project.publicationState === "published" ? (
                <EvidenceCard key={project.slug} project={project as FeaturedEvidenceProject} projectHref={`/projects/${project.slug}`} />
              ) : <SelectedProjectCard key={project.slug} project={project} />)}
            </div>
          ) : (
            <div className="tes-tech-card p-8"><FileCheck2 className="size-6 text-[var(--tes-orange)]" aria-hidden="true" /><p className="mt-5 text-sm text-[var(--tes-ice)]">No public project derivatives are available at this time.</p></div>
          )}
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
