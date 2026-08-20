import QuoteForm from "@/components/QuoteForm";
import OutputComparator from "@/components/OutputComparator";
import ProjectSequence from "@/components/ProjectSequence";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import {
  ArrowLeft,
  ArrowUpRight,
  Boxes,
  ChevronRight,
  FileStack,
  Loader2,
} from "lucide-react";
import { lazy, Suspense, useEffect, useMemo, useState } from "react";
import {
  loadPublicProjectLibrary,
  type PublicLibraryProject,
  type PublicProjectOutput,
} from "@/lib/publicProjectLibrary";
import { Link, useRoute } from "wouter";

const StructuralModelViewer = lazy(
  () => import("@/components/StructuralModelViewer")
);
const serviceLabels: Record<string, string> = {
  "structural-steel-detailing": "Structural Steel Design",
  "3d-modeling": "3D Modeling & Detailing",
  "shop-drawing-production": "Fabrication & Shop Drawings",
  "quantity-takeoff-estimation": "Full Trade Takeoffs & Cost Estimation",
  "ifc-bim-coordination": "Model Coordination",
  "fabrication-ready-output": "Fabrication-Ready Output",
};

function useProject(slug: string) {
  const [projects, setProjects] = useState<PublicLibraryProject[]>([]);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let active = true;
    void loadPublicProjectLibrary()
      .then(library => active && setProjects(library.projects))
      .catch(() => active && setFailed(true));
    return () => {
      active = false;
    };
  }, []);
  return {
    project: projects.find(project => project.slug === slug),
    loading: projects.length === 0 && !failed,
    failed,
  };
}

function imageOutputs(project: PublicLibraryProject) {
  return project.outputs.filter(
    (output): output is PublicProjectOutput & { imageUrl: string } =>
      Boolean(output.imageUrl)
  );
}

export default function ProjectCaseStudy() {
  const [, params] = useRoute("/projects/:slug");
  const slug = params?.slug || "";
  const { project, loading, failed } = useProject(slug);
  const [activeOutputIndex, setActiveOutputIndex] = useState(0);
  const visuals = useMemo(
    () => (project ? imageOutputs(project) : []),
    [project]
  );

  if (loading) return <ProjectLoading />;
  if (!project || failed) return <ProjectUnavailable />;
  const activeOutput = visuals[activeOutputIndex] || visuals[0];
  const posterSrc = activeOutput?.imageUrl || project.imageUrl;
  const posterAlt =
    activeOutput?.altText || `${project.title} selected project output`;
  const verifiedPair = project.comparisonPairs[0];
  const comparable = verifiedPair
    ? [
        visuals.find(output => output.id === verifiedPair.leftOutputId),
        visuals.find(output => output.id === verifiedPair.rightOutputId),
      ]
    : null;
  const model = project.modelUrl
    ? {
        storageUrl: project.modelUrl,
        componentCount: null,
        performanceBudgetKb: null,
        fallbackReady: true,
      }
    : null;
  const sequenceSteps = visuals.slice(0, 4).map(output => ({
    id: output.id,
    title: output.title,
    description: output.caption,
    imageUrl: output.imageUrl,
    altText: output.altText,
  }));

  return (
    <div className="tes-site">
      <SiteHeader />
      <main>
        <section className="border-b border-[var(--tes-line)]">
          <div className="container py-8 lg:py-12">
            <Link
              className="inline-flex items-center gap-2 text-[0.67rem] font-bold tracking-[0.12em] text-[var(--tes-ice)] transition-colors hover:text-[var(--tes-orange)]"
              href="/projects"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" /> PROJECT
              FIELD
            </Link>
            <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(22rem,0.88fr)] lg:items-end">
              <div>
                <p className="tes-eyebrow">
                  {project.tier === "flagship"
                    ? "Featured project"
                    : "Selected project"}{" "}
                  / {project.market}
                </p>
                <h1 className="tes-display mt-5 max-w-3xl text-5xl font-semibold leading-[0.88] text-[var(--tes-paper)] sm:text-7xl">
                  {project.title}
                </h1>
                <p className="mt-6 max-w-2xl text-base leading-7 text-[var(--tes-ice)]">
                  {project.projectType} project context with selected public TES
                  outputs.
                </p>
                <dl className="mt-9 grid max-w-xl grid-cols-2 gap-px bg-[var(--tes-line)] sm:grid-cols-3">
                  <Metric label="MARKET" value={project.market} />
                  <Metric
                    label="OUTPUTS"
                    value={`${project.outputs.length} PUBLISHED`}
                  />
                  <Metric
                    label="MODEL"
                    value={model ? "AVAILABLE" : "PENDING"}
                  />
                </dl>
              </div>
              <div className="tes-tech-card p-5">
                <p className="text-[0.64rem] font-bold tracking-[0.14em] text-[var(--tes-orange)]">
                  PUBLIC PROJECT BOUNDARY
                </p>
                <p className="mt-3 text-sm leading-6 text-[var(--tes-ice)]">
                  This dossier uses public-safe project derivatives. Original
                  DWG, DXF, IFC, PDFs, archived source files, private client
                  names, and address-led metadata are not made available here.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="container grid gap-8 py-14 lg:grid-cols-[1.2fr_0.8fr] lg:py-20">
          <div className="overflow-hidden border border-[var(--tes-line)] bg-[var(--tes-paper)] p-2 sm:p-3">
            <div className="relative aspect-[1.45] bg-[var(--tes-paper)]">
              {posterSrc ? (
                <img
                  className="size-full object-contain mix-blend-multiply"
                  src={posterSrc}
                  alt={posterAlt}
                />
              ) : (
                <div className="tes-grid-surface size-full" />
              )}
            </div>
          </div>
          <div className="flex flex-col justify-center">
            <p className="tes-eyebrow">Selected outputs</p>
            <h2 className="tes-display mt-4 text-4xl font-semibold leading-[0.92] text-[var(--tes-paper)]">
              {visuals.length > 1
                ? "Move between project views."
                : "Inspect this project output."}
            </h2>
            <p className="mt-5 text-sm leading-6 text-[var(--tes-ice)]">
              Each visible item is a selected project output linked to its
              service context. It is not a download or a replacement for
              contractual engineering documentation.
            </p>
            <div className="mt-7 divide-y divide-[var(--tes-line)] border-y border-[var(--tes-line)]">
              {visuals.map((output, index) => (
                <button
                  className={`flex w-full items-center justify-between gap-4 py-4 text-left transition-colors ${index === activeOutputIndex ? "text-[var(--tes-orange)]" : "text-[var(--tes-paper)] hover:text-[var(--tes-cyan)]"}`}
                  type="button"
                  onClick={() => setActiveOutputIndex(index)}
                  key={output.id}
                  aria-pressed={index === activeOutputIndex}
                >
                  <span>
                    <span className="mr-3 text-[0.62rem] font-bold tracking-[0.12em] text-[var(--tes-ice)]">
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
        {comparable?.[0] && comparable[1] && (
          <OutputComparator
            left={comparable[0]}
            right={comparable[1]}
            heading={
              verifiedPair?.relationship || "Compare selected project views."
            }
          />
        )}
        {sequenceSteps.length >= 3 && (
          <ProjectSequence projectTitle={project.title} steps={sequenceSteps} />
        )}
        <section className="container grid gap-8 py-14 lg:grid-cols-[0.72fr_1.28fr] lg:py-20">
          <div>
            <p className="tes-eyebrow">Project context</p>
            <h2 className="tes-display mt-4 text-4xl font-semibold leading-[0.93] text-[var(--tes-paper)]">
              Evidence-aware project storytelling.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-6 text-[var(--tes-ice)]">
              Story stages are displayed only when they are supported by the
              project’s approved public record. This project currently publishes
              its type, market, selected outputs, model availability, and
              service links.
            </p>
          </div>
          <div className="grid gap-px bg-[var(--tes-line)] sm:grid-cols-2">
            <StoryCard label="PROJECT TYPE" value={project.projectType} />
            <StoryCard label="MARKET" value={project.market} />
            <ServiceLinks serviceSlugs={project.serviceSlugs} />
            <StoryCard
              label="PUBLISHED DELIVERABLES"
              value={project.outputs
                .map(output => output.title)
                .slice(0, 4)
                .join(" · ")}
            />
          </div>
        </section>
        <section className="border-y border-[var(--tes-line)] bg-[oklch(0.205_0.024_246)] py-14 lg:py-20">
          <div className="container grid gap-7 lg:grid-cols-[0.78fr_1.22fr]">
            <div className="tes-tech-card p-7">
              <Boxes
                className="size-6 text-[var(--tes-orange)]"
                aria-hidden="true"
              />
              <p className="tes-eyebrow mt-9">Interactive model</p>
              <h2 className="tes-display mt-4 text-3xl font-semibold leading-[0.94] text-[var(--tes-paper)]">
                {model
                  ? "Inspect the public GLB derivative."
                  : "A public model is not available yet."}
              </h2>
              <p className="mt-5 text-sm leading-6 text-[var(--tes-ice)]">
                {model
                  ? "Load the optimized derivative when you choose to inspect it. The model experience keeps static output alternatives available."
                  : "The approved public project record currently provides static selected outputs only. A model view is added only after separate geometry, metadata, and performance review."}
              </p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              {model ? (
                <Suspense
                  fallback={<StaticOutput src={posterSrc} alt={posterAlt} />}
                >
                  <StructuralModelViewer
                    model={model}
                    posterSrc={posterSrc}
                    posterAlt={posterAlt}
                  />
                </Suspense>
              ) : (
                <StaticOutput src={posterSrc} alt={posterAlt} />
              )}
              <div className="border border-dashed border-[var(--tes-line)] p-6">
                <FileStack
                  className="size-6 text-[var(--tes-cyan)]"
                  aria-hidden="true"
                />
                <p className="mt-16 text-[0.64rem] font-bold tracking-[0.14em] text-[var(--tes-orange)]">
                  DELIVERABLE CONTEXT
                </p>
                <h3 className="mt-2 font-['Space_Grotesk'] text-2xl font-semibold tracking-[-0.05em] text-[var(--tes-paper)]">
                  Technical output with clear boundaries.
                </h3>
                <p className="mt-4 text-sm leading-6 text-[var(--tes-ice)]">
                  The displayed material communicates technical capability. It
                  does not distribute source files, assert unverified metrics,
                  or identify private clients.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section
          className="border-t border-[var(--tes-line)] bg-[oklch(0.125_0.018_247)]"
          id="quote"
        >
          <div className="container grid gap-10 py-14 lg:grid-cols-[0.64fr_1.36fr] lg:py-20">
            <div>
              <p className="tes-eyebrow">Secure project enquiry</p>
              <h2 className="tes-display mt-4 text-4xl font-semibold leading-[0.92] text-[var(--tes-paper)]">
                Bring the next scope into focus.
              </h2>
              <p className="mt-5 text-sm leading-6 text-[var(--tes-ice)]">
                Share the relevant service, project size, and delivery needs.
                Supporting uploads remain private within the secure enquiry
                process.
              </p>
              <a
                className="mt-7 inline-flex items-center gap-2 text-[0.66rem] font-bold tracking-[0.12em] text-[var(--tes-orange)]"
                href="/contact"
              >
                Open the full enquiry page{" "}
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </div>
            <div className="tes-tech-card p-6 sm:p-8">
              <QuoteForm />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

function StaticOutput({
  src,
  alt,
}: {
  src?: string | null;
  alt?: string | null;
}) {
  return (
    <div className="tes-tech-card overflow-hidden">
      <div className="aspect-[1.45] bg-[var(--tes-paper)] p-2">
        {src ? (
          <img
            className="size-full object-contain mix-blend-multiply"
            src={src}
            alt={alt || "Selected project output"}
          />
        ) : (
          <div className="tes-grid-surface size-full" />
        )}
      </div>
      <p className="p-4 text-[0.62rem] font-bold tracking-[0.1em] text-[var(--tes-ice)]">
        STATIC PROJECT OUTPUT
      </p>
    </div>
  );
}
function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-[var(--tes-paper)] p-3">
      <dt className="text-[0.56rem] font-bold tracking-[0.12em] text-[var(--tes-cyan)]">
        {label}
      </dt>
      <dd className="mt-2 text-xs font-bold tracking-[0.08em] text-[var(--tes-deep)]">
        {value}
      </dd>
    </div>
  );
}
function StoryCard({ label, value }: { label: string; value: string }) {
  return (
    <article className="bg-[var(--tes-paper)] p-5">
      <p className="text-[0.6rem] font-bold tracking-[0.13em] text-[var(--tes-cyan)]">
        {label}
      </p>
      <p className="mt-4 text-sm leading-6 text-[oklch(0.31_0.03_246)]">
        {value}
      </p>
    </article>
  );
}
function ServiceLinks({ serviceSlugs }: { serviceSlugs: string[] }) {
  return (
    <article className="bg-[var(--tes-paper)] p-5">
      <p className="text-[0.6rem] font-bold tracking-[0.13em] text-[var(--tes-cyan)]">
        SERVICE CONTEXT
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {serviceSlugs.map(slug => (
          <Link
            className="border border-[oklch(0.25_0.025_246_/_0.2)] px-2.5 py-2 text-[0.61rem] font-bold tracking-[0.08em] text-[var(--tes-deep)] transition-colors hover:border-[var(--tes-cyan)] hover:text-[var(--tes-cyan)]"
            href={`/services/${slug}`}
            key={slug}
          >
            {serviceLabels[slug] || slug}
          </Link>
        ))}
      </div>
    </article>
  );
}
function ProjectLoading() {
  return (
    <div className="tes-site">
      <SiteHeader />
      <main className="container grid min-h-[70vh] place-items-center">
        <div className="flex items-center gap-3 text-sm text-[var(--tes-ice)]">
          <Loader2 className="size-5 animate-spin" aria-hidden="true" />
          Loading project dossier…
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
function ProjectUnavailable() {
  return (
    <div className="tes-site">
      <SiteHeader />
      <main className="container grid min-h-[70vh] place-items-center py-20">
        <div className="tes-tech-card max-w-xl p-8">
          <p className="tes-eyebrow">Project unavailable</p>
          <h1 className="tes-display mt-4 text-4xl font-semibold text-[var(--tes-paper)]">
            This public project record is not available.
          </h1>
          <Link className="tes-button-primary mt-7" href="/projects">
            Return to project field{" "}
            <ArrowLeft className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
